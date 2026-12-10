(function (root) {
  'use strict';
  const M=root.GarageRepublicModel,A=root.GarageRepublicArt,D=root.GarageRepublicDetail,R=root.GarageRepublicRace,
    S=root.GarageRepublicScenery,Car=root.GarageRepublicCarRender;
  const {VW:W,VH:H,gradient,rect,poly,ellipse,round,line,radial,lettering}=A;
  const TAU=Math.PI*2;
  const skins=[
    {sky:['#273d53','#81999e','#e7b492'],terrain:['#5f686a','#646d6f'],road:['#555e61','#576064'],hill:'#536b72',fog:'#bac0ad',line:'#d0cfc0',object:'#40545c'},
    {sky:['#417b9b','#9eb7bc','#dbd9bc'],terrain:['#687c58','#728660'],road:['#50595b','#535d5f'],hill:'#729086',fog:'#c0cfc0',line:'#f0ebc9',object:'#385e55'},
    {sky:['#3b6365','#8ba79f','#bfd2b2'],terrain:['#566749','#62724e'],road:['#897158','#8e765a'],hill:'#5b7d73',fog:'#afbba0',line:'#cdbea3',object:'#405c49'},
    {sky:['#447caa','#9bbfce','#e3e1c4'],terrain:['#618264','#6a8c6b'],road:['#555b62','#585f66'],hill:'#7d9da2',fog:'#c7d5ca',line:'#f2eee0',object:'#596f78'},
    {sky:['#172434','#394859','#747b81'],terrain:['#34484c','#3a4e52'],road:['#3d4c55','#43545d'],hill:'#4b6069',fog:'#87979d',line:'#c7d4d2',object:'#394f5b'}
  ];

  function seeded(n){const k=Math.sin(n*127.1+31.7)*43758.5453;return k-Math.floor(k);}
  // Shared GP daylight palette: quantized distance haze and cached surface
  // lighting. Keep opacity of decals/fences; leave UI and other tracks alone.
  // Visual-only profiles: collision geometry, fine road ribbon, traffic
  // and countdown signals are identical at every quality setting.
  const GP_QUALITY=Object.freeze({
    high:Object.freeze({scale:2,archNear:88,archMid:230,detail:85,terrain:270,trees:640,thin:380,scrub:135,shadows:115,buildingShadows:210,speckle:6}),
    balanced:Object.freeze({scale:1.5,archNear:65,archMid:170,detail:62,terrain:215,trees:555,thin:300,scrub:100,shadows:85,buildingShadows:160,speckle:4}),
    low:Object.freeze({scale:1,archNear:45,archMid:125,detail:46,terrain:165,trees:470,thin:235,scrub:70,shadows:55,buildingShadows:115,speckle:2})
  });
  const qualityNames=['low','balanced','high'];
  function gpQuality(name){return Object.hasOwn(GP_QUALITY,name)?GP_QUALITY[name]:GP_QUALITY.high;}
  function gpQualityController(start='high'){
    let level=qualityNames.includes(start)?qualityNames.indexOf(start):2,average=0,bad=0,good=0,warm=0;
    function resetSamples(){average=bad=good=warm=0;}
    return {
      get level(){return qualityNames[level];},
      resetSamples,
      sample(cost,interval){
        // Ignore missing frames, long tab suspensions and startup asset work.
        if(!Number.isFinite(cost)||!Number.isFinite(interval)||cost<0||interval<=0||interval>250){resetSamples();return qualityNames[level];}
        const seconds=Math.min(interval,100)/1000;
        warm+=seconds;
        average=average===0?cost:average+(cost-average)*(1-Math.exp(-seconds*4));
        if(warm<.8)return qualityNames[level];
        const overloaded=average>16.5||(average>7&&interval>27);
        const spare=average<8.5&&interval<21;
        bad=overloaded?bad+seconds:Math.max(0,bad-seconds*2);
        good=spare?good+seconds:0;
        if(level>0&&bad>=1.15){level--;resetSamples();}
        else if(level<2&&good>=7.0){level++;resetSamples();}
        return qualityNames[level];
      }
    };
  }
  const GP_HAZE=[184,201,198],gpPalette=new Map(),gpFaceLight=new WeakMap();
  function gpTone(color,depth=0,light=1){
    if(typeof color!=='string'||!/^#[0-9a-f]{6}([0-9a-f]{2})?$/i.test(color))return color;
    const distance=M.clamp((depth-55)/625,0,1);
    const fog=Math.round((1-Math.exp(-1.65*distance))*14)/24;
    const l=Math.round(M.clamp(light,.72,1.12)*25)/25;
    const key=color+':'+fog+':'+l;
    if(gpPalette.has(key))return gpPalette.get(key);
    const rgb=[1,3,5].map(i=>parseInt(color.slice(i,i+2),16));
    const result='#'+rgb.map((v,i)=>Math.round(M.clamp(v*l*(1-fog)+GP_HAZE[i]*fog,0,255)).toString(16).padStart(2,'0')).join('')+color.slice(7);
    gpPalette.set(key,result);return result;
  }
  const gpFaceLists=new WeakMap();
  function gpFaces(chunk,level){
    let lists=gpFaceLists.get(chunk);
    if(!lists){
      lists=[chunk.faces.filter(f=>f.lod===0),chunk.faces.filter(f=>f.lod<=1),chunk.faces];
      gpFaceLists.set(chunk,lists);
    }
    return lists[level];
  }
  function gpLight(face){
    if(gpFaceLight.has(face))return gpFaceLight.get(face);
    const p=face.points,a=p[0],b=p[1],c=p[2];
    const u=b.map((v,i)=>v-a[i]),v=c.map((v,i)=>v-a[i]);
    const n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],length=Math.hypot(...n)||1;
    // Some original procedural meshes have mixed winding. Axis shading
    // provides stable roof/wall contrast without depending on winding.
    const vertical=Math.abs(n[1])/length,axis=Math.abs(n[0])/length;
    const light=.84+.18*vertical+.06*axis;
    gpFaceLight.set(face,light);return light;
  }
  const xyz=(p,side)=>p.lateralPoint?p.lateralPoint(side):({x:p.dx+p.nx*side,y:p.dy,z:p.z+p.dz*side});
  const PIX_NEAR=1.18;
  const vergeDrop=span=>M.clamp(span*.21,0,2.4);
  function clipped(points){
    let inside=0;
    for(const point of points)if(point.z>=PIX_NEAR)inside++;
    if(inside===points.length)return points;
    if(inside===0)return [];
    const result=[];
    for(let i=0;i<points.length;i++){
      const a=points[i],b=points[(i+1)%points.length],visible=a.z>=PIX_NEAR,next=b.z>=PIX_NEAR;
      if(visible)result.push(a);
      if(visible!==next){
        const amount=(PIX_NEAR-a.z)/(b.z-a.z);
        result.push({x:a.x+(b.x-a.x)*amount,y:a.y+(b.y-a.y)*amount,z:PIX_NEAR});
      }
    }
    return result;
  }
  // A fixed world-space lattice prevents road triangles, kerbs and gravel
  // markings from jumping when the camera crosses a distance/LOD threshold.
  // Local edges align with the distant road's 12 m chunks at every frame.
  function gpRoadDistances(distance,chase,track){
    if(track?.nordschleifeDevelopment&&track.stationsBetween){
      // Use the exact source cross sections, with boundaries aligned to
      // the remote chunks in each lap (including the shortened last chunk).
      const boundary=(d,upper)=>{
        const lap=Math.floor(d/track.length),local=d-lap*track.length;
        return lap*track.length+Math.min(track.length,(upper?Math.ceil(local/12):Math.floor(local/12))*12);
      };
      return track.stationsBetween(boundary(distance-(chase?24:12),false),boundary(distance+414,true));
    }
    const start=Math.floor((distance-(chase?24:12))/12)*12;
    const end=Math.ceil((distance+414)/12)*12;
    const result=[];
    for(let d=start;d<=end;d+=3)result.push(d);
    return result;
  }
  function gpClipSegment(a,b){
    if(a.z<PIX_NEAR&&b.z<PIX_NEAR)return null;
    if(a.z>=PIX_NEAR&&b.z>=PIX_NEAR)return [a,b];
    const t=(PIX_NEAR-a.z)/(b.z-a.z);
    const q={x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t,z:PIX_NEAR};
    return a.z<PIX_NEAR?[q,b]:[a,q];
  }
  function gpRail(c,track,project,layers,d,next,side){
    const e=renderEdge(track,d,side),n=renderEdge(track,next,side);
    const a=side*e.barrier,b=side*n.barrier;
    const p=(at,offset,h)=>{const q=project(at,offset,h);return {x:q.dx,y:q.dy,z:q.z};};
    const origin=project(d),screen=q=>[W*.5+q.x*origin.focal/q.z,origin.h+q.y*origin.focal/q.z];
    const visible=xy=>!xy.every(q=>q[0]<-70)&&!xy.every(q=>q[0]>W+70)&&!xy.every(q=>q[1]<-65)&&!xy.every(q=>q[1]>H+70);
    const band=(lowA,highA,lowB,highB,color)=>{
      const points=clipped([p(d,a,lowA),p(next,b,lowB),p(next,b,highB),p(d,a,highA)]);
      if(points.length<3)return;
      const xy=points.map(screen);if(!visible(xy))return;
      const depth=points.reduce((s,q)=>s+q.z,0)/points.length;
      layers.push({depth,xy,color:gpTone(color,depth)});
    };
    const stroke=(heightA,heightB,color,width)=>{
      const seg=gpClipSegment(p(d,a,heightA),p(next,b,heightB));
      if(!seg)return;
      const xy=seg.map(screen);if(!visible(xy))return;
      const depth=(seg[0].z+seg[1].z)/2;
      layers.push({depth,paint:()=>line(c,...xy[0],...xy[1],gpTone(color,depth),M.clamp(origin.focal*width/depth,.45,2))});
    };
    if(e.pit>.5||n.pit>.5){
      const hA=.76+.36*M.clamp(e.pit,0,1),hB=.76+.36*M.clamp(n.pit,0,1);
      band(0,hA,0,hB,'#92958d');
      band(hA-.045,hA,hB-.045,hB,'#d1d2c8');
      return;
    }
    band(.51,.68,.51,.68,'#687773');
    band(.68,.81,.68,.81,'#b3bcb5');
    band(.39,.46,.39,.46,'#87958f');
    stroke(2.9,2.9,'#87978ba0',.026);
    if(Math.min(origin.z,project(next).z)<110)for(let j=1;j<=3;j++){
      const h=.81+(2.9-.81)*j/4;stroke(h,h,'#74847950',.012);
    }
    for(let poleD=Math.ceil(d/8)*8;poleD<next;poleD+=8){
      const edge=renderEdge(track,poleD,side),offset=side*edge.barrier;
      if(edge.pit>.5)continue;
      const foot=project(poleD,offset),head=project(poleD,offset,2.9);
      if(foot.z<PIX_NEAR||foot.x<-60||foot.x>W+60)continue;
      layers.push({depth:foot.z,paint(){
        line(c,foot.x,foot.y,head.x,head.y,gpTone('#4c5856',foot.z),M.clamp(head.s*.095,.7,6));
        const size=M.clamp(head.s*.035,.65,2.8);
        ellipse(c,head.x,head.y-1,size,size*.65,side>0?'#ffe9b3':'#d48665');
      }});
    }
  }
  function stripPoints(p,q,left,right){
    const adjust=side=>p.trackWidth&&q.trackWidth&&Math.abs(side)>p.trackWidth-.7?side+Math.sign(side)*(q.trackWidth-p.trackWidth):side;
    return clipped([xyz(p,left),xyz(p,right),xyz(q,adjust(right)),xyz(q,adjust(left))]).map(point=>
      [W*.5+point.x*p.focal/point.z,p.h+point.y*p.focal/point.z]);
  }
  const quad=(c,p,q,left,right,color)=>{
    const points=stripPoints(p,q,left,right);
    if(points.length>=3)poly(c,points,color);
    return points;
  };
  function variableStrip(c,p,q,a,b,na,nb,color){
    const points=clipped([xyz(p,a),xyz(p,b),xyz(q,nb),xyz(q,na)]).map(point=>[W*.5+point.x*p.focal/point.z,p.h+point.y*p.focal/point.z]);
    if(points.length>=3)poly(c,points,color);
    return points;
  }
  function gpStrip(c,p,q,left,right,side,color){
    const a=left[0]*side,b=left[1]*side,na=right[0]*side,nb=right[1]*side;
    return variableStrip(c,p,q,a,b,na,nb,color);
  }
  function gpMargins(c,track,p,q,d,next,sides=[-1,1]){
    for(const side of sides){
      const a=renderEdge(track,d,side),b=renderEdge(track,next,side),cell=((d%track.length)+track.length)%track.length,alt=Math.floor(cell/18)%2;
      const band=(from,to,col)=>gpStrip(c,p,q,[from(a),to(a)],[from(b),to(b)],side,gpTone(col,(p.z+q.z)*.5));
      band(e=>e.road,e=>e.barrier+(track.nordschleifeDevelopment?0:9),alt?'#71834f':'#70824e');
      band(e=>e.road,e=>e.asphalt,alt?'#767d79':'#757c78');
      band(e=>e.asphalt,e=>e.gravel,alt?'#b5a487':'#b4a386');
      band(e=>e.gravel,e=>e.barrier,alt?'#70824f':'#6f814e');
      if(a.kerb>.04||b.kerb>.04){
        band(e=>e.road-.045,e=>e.road+e.kerb,Math.floor(cell/3)%2?'#b63c32':'#eee9d9');
        band(e=>e.road+e.kerb,e=>Math.min(e.asphalt,e.road+e.kerb+.42),'#547d55');
      }
      if(a.pit>0||b.pit>0){
        band(e=>e.road+.15,e=>e.road+.88,'#777e7c');
        band(e=>(e.pitInner??e.barrier+.65),e=>(e.pitOuter??e.barrier+.65),'#515a60');
        band(e=>(e.pitInner??e.barrier+.65)+((e.pitOuter??e.barrier+.65)-(e.pitInner??e.barrier+.65))*.64,e=>(e.pitOuter??e.barrier+.65),'#8e9490');
        band(e=>(e.pitInner??e.barrier+.65)+((e.pitOuter??e.barrier+.65)-(e.pitInner??e.barrier+.65))*.59,e=>(e.pitInner??e.barrier+.65)+((e.pitOuter??e.barrier+.65)-(e.pitInner??e.barrier+.65))*.64,'#ac4f44');
        band(e=>(e.pitInner??e.barrier+.65)+.22,e=>(e.pitInner??e.barrier+.65)+.30,'#d7ded7');
        band(e=>(e.pitOuter??e.barrier+.65)-.28,e=>(e.pitOuter??e.barrier+.65)-.20,'#d7ded7');
      }
      if(p.z<155&&a.gravel-a.asphalt>2){
        for(let i=0;i<4;i++){
          const f=(i+.5)/4,offset=(a.asphalt+(a.gravel-a.asphalt)*f)*side;
          const nd=(b.asphalt+(b.gravel-b.asphalt)*f)*side;
          variableStrip(c,p,q,offset,offset+.08*side,nd,nd+.08*side,'#82735c3a');
        }
      }
    }
  }
  function verge(c,p,q,edge,side,color){
    const bank=(section,span)=>{
      const point=xyz(section,side*(edge+span+(section.trackWidth&&p.trackWidth?section.trackWidth-p.trackWidth:0)));
      point.y+=vergeDrop(span);
      return point;
    };
    const points=clipped([bank(p,0),bank(p,8.5),bank(q,8.5),bank(q,0)]).map(point=>
      [W*.5+point.x*p.focal/point.z,p.h+point.y*p.focal/point.z]);
    if(points.length>=3)poly(c,points,color);
  }

  function camera(track,car,view,rig,dt=1/60,reducedMotion=false){
    const at=track.at(car.d),chase=view==='chase',speed=Math.max(0,car.v);
    // Filter the road tangent across several metres, avoiding camera kicks
    // at discrete GPS/spline vertices without changing driving physics.
    const tangent=track.at(car.d-4),future=track.at(car.d+4);
    const heading=Math.atan2(future.x-tangent.x,future.z-tangent.z)+car.yaw;
    const contact=track.nordschleifeDevelopment?track.roadAt(car.d,car.x):null;
    const px=contact?contact.x:at.x+Math.cos(at.heading)*car.x,pz=contact?contact.z:at.z-Math.sin(at.heading)*car.x;
    const surface=contact&&Math.abs(car.x)>track.widthAt(car.d,Math.sign(car.x))?track.gpGroundHeight?.(px,pz):null;
    const baseY=Number.isFinite(surface)?surface:contact?contact.y:at.y;
    const curve=track.at(car.d+Math.min(65,13+speed*.79));
    const lead=R.roundAngle(curve.heading-heading),speedMix=M.clamp(speed/64,0,1);
    const ls=M.clamp(car.steering*5.5+Math.sin(lead)*1.1,-1.25,1.25);
    const behind=chase?7.1+3.1*speedMix:view==='hood'?-.75:.49;
    const ahead=track.at(car.d+18),back=track.at(car.d-8);
    const pitch=M.clamp((ahead.y-back.y)/26,-.21,.21);
    const desired={
      x:px-Math.sin(heading)*behind+Math.cos(heading)*(chase?ls:0),
      y:baseY+(chase?2.75+Math.min(1.09,speed*.024):view==='hood'?1.09:1.55),
      z:pz-Math.cos(heading)*behind-Math.sin(heading)*(chase?ls:0),
      yaw:heading+(chase?M.clamp(lead*.40,-.28,.28):M.clamp(lead*.065,-.075,.075)),
      horizon:(chase?224:view==='hood'?232:238)+pitch*75-(chase?Math.abs(ls):0),
      focal:(chase?555:536)-speedMix*(reducedMotion?31:chase?102:88),
      roll:reducedMotion?0:M.clamp((car.steering*.050+lead*.014+(car.roll||0)*.15)*M.clamp(speed/16,0,1),-.025,.025)*(chase?1:.50)
    };
    if(track.nordschleifeDevelopment&&chase){
      const ground=track.gpGroundHeight?.(desired.x,desired.z);
      if(Number.isFinite(ground))desired.y=Math.max(desired.y,ground+.75);
    }
    if(!rig)return {...desired};
    const origin=[at.x,at.y,at.z],previous=rig.origin;
    const teleport=previous&&Math.hypot(origin[0]-previous[0],origin[2]-previous[2])>Math.max(28,speed*Math.min(.2,dt)*3+8);
    if(rig.view!==view||!previous||teleport)Object.assign(rig,desired);
    else{
      // Advance with the road origin first, then damp the relative camera
      // offset. This prevents a world-space lag of many metres at high speed.
      rig.x+=origin[0]-previous[0];rig.y+=origin[1]-previous[1];rig.z+=origin[2]-previous[2];
      const time=M.clamp(dt,0,.2),smooth=rate=>1-Math.exp(-time*rate);
      const position=smooth(chase?8:28);
      for(const field of ['x','y','z'])rig[field]+=(desired[field]-rig[field])*position;
      rig.yaw+=R.roundAngle(desired.yaw-rig.yaw)*smooth(chase?7:13);
      rig.horizon+=(desired.horizon-rig.horizon)*smooth(4.5);
      rig.focal+=(desired.focal-rig.focal)*smooth(3.8);
      rig.roll+=(desired.roll-rig.roll)*smooth(4.2);
      if(reducedMotion)rig.roll=0;
    }
    if(track.nordschleifeDevelopment&&chase){
      const ground=track.gpGroundHeight?.(rig.x,rig.z);
      if(Number.isFinite(ground))rig.y=Math.max(rig.y,ground+.75);
    }
    rig.view=view;rig.origin=origin;
    return Object.fromEntries([...Object.keys(desired),'view'].map(key=>[key,rig[key]]));
  }

  // Static chunk index; query only nearby world cells. Large chunks keep
  // their true bounding radius, so no geometry is lost at a cell boundary.
  const gpSpatialCache=new WeakMap();
  function gpNearby(chunks,x,z,range){
    let index=gpSpatialCache.get(chunks);
    if(!index){
      const size=96,cells=new Map();let radius=0;
      for(const chunk of chunks){
        const [cx,,cz]=chunk.center,key=Math.floor(cx/size)+':'+Math.floor(cz/size);
        if(!cells.has(key))cells.set(key,[]);
        cells.get(key).push(chunk);radius=Math.max(radius,chunk.radius);
      }
      index={size,cells,radius};gpSpatialCache.set(chunks,index);
    }
    const {size,cells,radius}=index,reach=range+radius,found=[];
    for(let j=Math.floor((z-reach)/size);j<=Math.floor((z+reach)/size);j++)
      for(let i=Math.floor((x-reach)/size);i<=Math.floor((x+reach)/size);i++){
        const cell=cells.get(i+':'+j);if(!cell)continue;
        for(const chunk of cell){
          if(Math.abs(chunk.center[0]-x)<=range+chunk.radius&&Math.abs(chunk.center[2]-z)<=range+chunk.radius)found.push(chunk);
        }
      }
    return found;
  }
  // Static lattice stations repeat over thousands of frames. Cache only
  // integer/half-metre samples, bounded per track; moving cars stay exact.
  const stationCache=new WeakMap(),edgeCache=new WeakMap();
  function renderStation(track,d){
    const fixed=Number.isInteger(d*2),key=d;
    let cache=stationCache.get(track);
    if(fixed&&!cache){cache=new Map();stationCache.set(track,cache);}
    if(fixed&&cache.has(key))return cache.get(key);
    const p=track.at(d),value={...p,co:Math.cos(p.heading),si:Math.sin(p.heading),w:track.geoReference?R.widthAt(track,d):0};
    if(fixed){if(cache.size>=16384)cache.clear();cache.set(key,value);}
    return value;
  }
  function renderEdge(track,d,side){
    if(!Number.isInteger(d*2))return R.gpEdge(track,d,side);
    let cache=edgeCache.get(track);
    if(!cache){cache=new Map();edgeCache.set(track,cache);}
    const key=d*4+(side>0?1:0);
    if(cache.has(key))return cache.get(key);
    const edge=R.gpEdge(track,d,side);
    if(cache.size>=16384)cache.clear();
    cache.set(key,edge);return edge;
  }
  function space(race,car,view,cameraState,dt,reducedMotion) {
    const track=race.track;
    const pose=camera(track,car,view,cameraState,dt,reducedMotion),{yaw,horizon,focal}=pose;
    const sin=Math.sin(yaw),cos=Math.cos(yaw);
    const cache=new Map();
    function project(d,side=0,height=0) {
      let t=cache?.get(d);
      if(!t){
        const p=renderStation(track,d);
        t={...p,nx:Math.cos(p.heading-yaw),dz:Math.sin(yaw-p.heading),...(track.nordschleifeDevelopment?{rawCache:new Map(),left:track.widthAt(d,-1),right:track.widthAt(d,1)}:{})};
        cache?.set(d,t);
      }
      const raw=(s,h=0)=>{
        // Adjacent road, edge lines, shoulders and barriers repeatedly
        // project the same world vertex. Sample it once per camera frame.
        let v=t.rawCache?.get(s);
        if(!v){
          const exact=track.nordschleifeDevelopment?track.roadAt(d,s):null;
          const x=exact?exact.x:t.x+t.co*s,z=exact?exact.z:t.z-t.si*s;
          const ground=exact&&(s< -t.left||s>t.right)?track.gpGroundHeight?.(x,z):null;
          const y=Number.isFinite(ground)?ground:exact?exact.y:t.y;
          const dx=x-pose.x,dz=z-pose.z;
          v={x:cos*dx-sin*dz,y:pose.y-y,z:sin*dx+cos*dz};
          t.rawCache?.set(s,v);
        }
        return h?{...v,y:v.y-h}:v;
      };
      const v=raw(side,height),forward=v.z,scale=focal/Math.max(PIX_NEAR,forward);
      return {x:W*.5+v.x*scale,y:horizon+v.y*scale,z:forward,s:scale,dx:v.x,dy:v.y,
        h:horizon,nx:t.nx,dz:t.dz,focal,trackWidth:t.w,...(track.nordschleifeDevelopment?{lateralPoint:s=>raw(s,height)}:{})};
    }
    return {project,horizon,yaw,pose};
  }

  function pole(c,x,y,s,scene,n,side) {
    const skin=skins[scene];
    const width=Math.max(2,s*(scene===0?2.45:2.9));
    if(scene===2||scene===1&&n%3!==0){
      const size=(2.8+seeded(n+scene*100)*4.1)*s;
      if(size<2)return;
      line(c,x,y,x+s*.16,y-size*.63,'#404a3b',Math.max(1,s*.25));
      for(let j=0;j<3;j++){
        const peak=y-size+(size*.2*j);
        const radius=width*(.18+j*.048);
        poly(c,[[x-radius,peak+size*.49],[x-radius*.74,peak+size*.35],[x-radius*.4,peak+size*.26],[x+s*.2,peak],
          [x+radius*.53,peak+size*.29],[x+radius*.76,peak+size*.38],[x+radius,peak+size*.50]],
          [skin.object,'#425e46','#314b3e'][j]);
        if(s>4){
          for(let k=0;k<11;k++){
            const a=D.hash(n+k,j,3), by=peak+size*(.14+a*.36), bx=x+(D.hash(n+j,k,5)-.5)*radius*1.50;
            line(c,bx,by,bx+radius*.18,by+size*.044,'#a8b8873c',Math.max(.5,s*.06));
          }
        }
      }
    }else if(scene===0&&n%3===1){
      const h=(2.4+seeded(n)*1.9)*s;
      rect(c,x-width*.55,y-h,width*1.1,h,'#635e52');
      poly(c,[[x-width*.55,y-h],[x-width*.26,y-h-s*.28],[x+width*.62,y-h-s*.28],[x+width*.55,y-h]],'#918674');
      for(let i=0;i<8;i++)line(c,x-width*.50+i*width*.13,y-h+s*.24,x-width*.50+i*width*.13,y-s*.13,'#313b3d8c',Math.max(.6,s*.05));
      line(c,x-width*.55,y-h+s*.18,x+width*.50,y-h+s*.18,'#c1aa8a6e',Math.max(1,s*.04));
      for(const b of [.23,.34,.83])line(c,x-width*b,y-h+s*.25,x-width*b,y-.04,'#273b3d99',Math.max(1,s*.1));
    }else if(scene>=3&&n%5===1){
      const w=width*3.1,h=s*4.3;
      rect(c,x-w/2,y-h,w,h,'#263941');
      poly(c,[[x-w*.59,y-h*1.30],[x+w*.48,y-h*1.37],[x+w*.67,y-h],[x-w*.50,y-h]],'#869393');
      for(let i=0;i<4;i++){
        rect(c,x-w*.44,y-h*.78+i*h*.17,w*.88,h*.08,'#a8b1aa');
        for(let j=0;j<15;j++)rect(c,x-w*.43+j*w*.06,y-h*.81+i*h*.17,Math.max(1,s*.17),Math.max(1,s*.21),j%3?'#7e5149':'#435868');
      }
    }else{
      const size=(scene>2?7.4:5.4)*s;
      line(c,x,y,x+s*.12,y-size,'#434d50',Math.max(1,s*.17));
      line(c,x,y-size,x+side*s*.85,y-size-s*.21,'#606f71',Math.max(1,s*.15));
      ellipse(c,x+side*s*.84,y-size-s*.21,Math.max(1,s*.24),Math.max(1,s*.1),'#f4dfac');
      if(scene===4&&s>2)ellipse(c,x+side*s*.84,y-size-s*.20,s*.97,s*.68,
        radial(c,x+side*s*.84,y-size-s*.20,s*.98,'#ffecb456','#ffecb400'));
    }
  }

  function post(c,p,scene,index) {
    const {x,y,s}=p;
    const sign=scene===2?'RALLYE':scene===0?'DEPOT':scene===1?'SP · 50':scene>=3?'PIT':'';
    const width=s*2.35,height=s*.73;
    if(s<1.6)return;
    line(c,x,y,x,y-s*2.65,'#536262',Math.max(1,s*.12));
    rect(c,x-width*.5,y-s*2.62,width,height,index%2?'#e1d7b6':'#294a4f');
    if(s>3)lettering(c,sign,x,y-s*2.13,Math.max(4,s*.37),index%2?'#293d41':'#ede7d0',800,'center');
  }

  function gantry(c,project,d,track) {
    const width=R.widthAt(track,d)+1.6;
    const a=project(d,-width),b=project(d,width);
    if(a.z<8||Math.min(a.s,b.s)<1.9)return;
    const left=project(d,-width,5.25),right=project(d,width,5.25);
    line(c,a.x,a.y,left.x,left.y,'#4d6066',Math.max(1,a.s*.26));
    line(c,b.x,b.y,right.x,right.y,'#53666a',Math.max(1,b.s*.26));
    const h=(left.s+right.s)*.43;
    poly(c,[[left.x,left.y],[right.x,right.y],[right.x,right.y+h],[left.x,left.y+h]],'#253840');
    line(c,left.x,left.y,right.x,right.y,'#a5bac0',Math.max(1,a.s*.07));
    lettering(c,d>80?'ZIEL':track.name.toUpperCase(),(left.x+right.x)/2,(left.y+right.y)/2+h*.72,
      M.clamp(h*.54,5,49),'#ece8d1',840,'center');
  }

  function warehouse(c,project,d,side,track,n){
    const center=track.width+12.6, near=d-6,far=d+12;
    const outside=center+10, height=3.1+(n%3)*1.25;
    const face=(a,b,h=0)=>project(a,b*side,h);
    const aa=face(near,center),bb=face(far,center),cc=face(far,outside),dd=face(near,outside);
    if(Math.min(aa.z,dd.z,bb.z,cc.z)<5.5)return;
    const atop=face(near,center,height),btop=face(far,center,height),ctop=face(far,outside,height),dtop=face(near,outside,height);
    const xy=p=>[p.x,p.y];
    const roof=n%2?'#818a83':'#777d78';
    const wall=n%2?'#716b5d':'#63716d';
    const edge=n%2?'#5e574c':'#495759';
    poly(c,[aa,bb,btop,atop].map(xy),wall);
    poly(c,[aa,dd,dtop,atop].map(xy),edge);
    poly(c,[atop,btop,ctop,dtop].map(xy),roof);
    const lip=Math.max(1,aa.s*.12);
    line(c,atop.x,atop.y,btop.x,btop.y,'#b1b2a1',lip);
    for(let i=0;i<5;i++){
      const u=near+2+i*3.1,p=face(u,center-.01,0),q=face(u,center-.01,height-.15);
      line(c,p.x,p.y,q.x,q.y,'#25383a60',Math.max(1,p.s*.1));
      if(i%2===0&&p.s>2.2){
        const a=face(u+.35,center-.055,.3),b=face(u+2.1,center-.055,.3);
        const at=face(u+.35,center-.055,height*.68),bt=face(u+2.1,center-.055,height*.68);
        poly(c,[a,b,bt,at].map(xy),'#34494c');
        for(let l=0;l<5;l++){
          const x=face(u+.36,center-.07,.42+l*height*.11),y=face(u+2.02,center-.07,.42+l*height*.11);
          line(c,x.x,x.y,y.x,y.y,'#7c938d78',Math.max(1,p.s*.045));
        }
      }
    }
  }

  function dashboard(c,car,course,seconds){
    const haze=gradient(c,0,394,0,H,[[0,'#2d3e42'],[.11,'#172329'],[.54,'#11191e'],[1,'#0e161b']]);
    poly(c,[[0,438],[92,416],[226,421],[330,405],[659,404],[775,417],[892,416],[960,439],[960,H],[0,H]],haze);
    poly(c,[[0,205],[40,244],[121,432],[84,461],[36,430],[0,341]],'#152329');
    poly(c,[[960,191],[931,239],[842,433],[885,453],[939,410],[960,311]],'#16252c');
    line(c,0,443,85,431,'#b4c6be50',2);line(c,871,431,960,445,'#b4c6be50',2);
    c.save();c.beginPath();c.rect(0,431,W,109);c.clip();D.grain(c,'steel',0,431,W,109,.38);c.restore();
    round(c,404,21,153,39,9,'#171f25','#78847e');
    round(c,411,26,139,28,6,gradient(c,412,27,412,54,[[0,'#9bafb4'],[.46,'#506c75'],[.52,'#30434c'],[1,'#21333a']]),'#4f686e');
    round(c,369,411,222,102,24,'#0c161b','#475957');
    const variant=car.profile.model;
    const dial=(cx,cy,r,max,n,unit)=>{
      ellipse(c,cx,cy,r,r,'#0b1417');
      c.beginPath();c.arc(cx,cy,r,0,TAU);c.strokeStyle='#66736e';c.lineWidth=1.5;c.stroke();
      for(let i=0;i<=10;i++){
        const a=Math.PI*.77+i/10*Math.PI*1.47;
        const x=Math.cos(a),y=Math.sin(a);
        line(c,cx+x*r*.76,cy+y*r*.76,cx+x*r*.88,cy+y*r*.88,i>8?'#dca377':'#ccdbce',1.8);
      }
      const a=Math.PI*.77+Math.min(1,n/max)*Math.PI*1.47;
      line(c,cx,cy,cx+Math.cos(a)*r*.69,cy+Math.sin(a)*r*.69,'#e8b778',2.2);
      ellipse(c,cx,cy,4,4,'#bfc9be');
      lettering(c,unit,cx,cy+15,8,'#a8b9b0',650,'center');
    };
    dial(425,459,36,260,car.v*3.6,'km/h');
    dial(535,459,36,8,Math.min(8,car.rpm*7.2+Math.sin(seconds*16)*.08),'×1000');
    c.save();c.translate(478,550);c.rotate(M.clamp(car.steering*2,-.55,.55));
    ellipse(c,0,0,54,49,'#273639');
    c.beginPath();c.arc(0,0,105,Math.PI,TAU);c.strokeStyle='#10181b';c.lineWidth=27;c.stroke();
    c.beginPath();c.arc(0,0,108,Math.PI,TAU);c.strokeStyle='#758580';c.lineWidth=1.3;c.stroke();
    line(c,-84,-45,-18,-9,'#354949',12);line(c,84,-45,18,-9,'#354949',12);
    rect(c,-7,-118,14,6,'#b78356');
    c.restore();
    for(const x of [180,727]){
      round(c,x,452,61,24,4,'#0d191d','#4b5e5e');
      for(let i=1;i<6;i++)line(c,x+10*i,457,x+10*i,470,'#5a6e6a',1);
    }
    if(variant>0){
      round(c,625,449,72,39,7,'#102326','#587072');
      lettering(c,variant>=3?'GANG '+car.gear:'TEMP',661,461,8,'#b4c6b8',780,'center');
      rect(c,636,470,50,5,'#2c4240');
      rect(c,636,470,Math.round(50*(.22+car.heat*.78)),5,car.heat>.75?'#d38571':'#91c3a9');
    }
    if(course.scene===4)rect(c,0,0,W,21,gradient(c,0,0,0,25,[[0,'#0a1a2180'],[1,'#11252c00']]));
  }

  function hood(c,car){
    const paint=M.COLORS[car.profile.color];
    poly(c,[[0,469],[136,449],[278,452],[351,441],[598,441],[681,452],[833,449],[960,470],[960,H],[0,H]],
      gradient(c,0,435,0,H,[[0,'#d7e5d772'],[.20,paint],[.69,paint],[1,'#0e1e258f']]));
    poly(c,[[55,485],[939,476],[960,500],[0,508]],gradient(c,280,459,430,503,[[0,'#e2eee025'],[1,'#cedecc61']]));
    line(c,188,482,263,540,'#12222676',2.8);line(c,774,482,699,540,'#12222676',2.8);
    if(car.profile.model>=2){
      round(c,391,462,177,20,6,'#233238','#a7b5ab');
      for(let i=0;i<13;i++)line(c,402+i*13,469,402+i*13,477,'#6a7c7d',2);
    }
  }

  function paintMotion(c,project,track,dist,speed,reducedMotion){
    const dirt=track.scene===2, width=track.width;
    const exposure=reducedMotion?0:M.clamp((speed-16)*.013,0,.68);
    for(let n=Math.floor((dist+126)/3);n>=Math.floor((dist-20)/3);n--){
      for(let j=0;j<4;j++){
        const depth=n*3+seeded(n*31+j)*2.8;
        const side=j%2?1:-1;
        const across=width*side*(j<2?.36+seeded(n*5+j)*.58:1.04+seeded(n*19+j)*.57);
        const a=project(depth,across),b=project(depth-(j<2?.12:.23)-exposure,across);
        if(b.z<2.8||a.y>H+30||a.x<-40||a.x>W+40)continue;
        const tone=j<2?(dirt?'#594b3d72':'#26363a62'):(track.scene===0?'#aaa28773':'#a9b38280');
        line(c,a.x,a.y,b.x,b.y,tone,M.clamp(a.s*(j<2?.035:.051),1,4.2));
      }
    }
  }

  function motionOf(driver,states,dt){
    const state=states?.[driver.id];
    if(!state)return {spin:0,braking:0};
    const change=driver.v-state.speed;
    const damping=1-Math.exp(-dt*8);
    state.accel+=(M.clamp(change/Math.max(.018,dt),-24,24)-state.accel)*damping;
    state.speed=driver.v;
    state.spin=(state.spin+driver.v*dt/(Car?.wheelRadius(driver.profile.model)??.33))%TAU;
    return {spin:state.spin,braking:M.clamp((-state.accel-2.7)/7,0,1)};
  }

  // GP architecture is anchored once in geographic world space. Unlike the
  // fictional tracks' roadside props, it is visible from every surrounding sector.
  // Distances, offsets and dimensions are visual estimates from the site map.
  const GP_ARCHITECTURE=[
    {id:'pit-building',kind:'pit',d:125,side:1,length:285,depth:22,offset:19,height:13.6,bays:33},
    {id:'race-control',kind:'tower',d:310,side:1,length:19,depth:17,offset:19,height:26},
    {id:'T3',kind:'main',d:68,side:-1,length:205,depth:28,offset:21,height:15.5,rows:18},
    {id:'T4',kind:'roofed',d:310,side:-1,length:145,depth:22,offset:25,height:12.2,rows:15},
    {id:'T4a',kind:'canopy',d:452,side:-1,length:50,depth:24,offset:24,height:15.1,rows:14},
    {id:'T11',kind:'open',d:3525,side:-1,length:90,depth:16,offset:36,height:7.8,rows:12},
    {id:'T12',kind:'open',d:4255,side:1,length:145,depth:19,offset:16,height:8.7,rows:14},
    {id:'T12a',kind:'open',d:4395,side:1,length:85,depth:13,offset:24,height:6.5,rows:10},
    // The remaining spectator terraces are located by the venue plan, not
    // generated at repeating intervals. Small setbacks protect the race corridor.
    {id:'T5a',kind:'open',d:1410,side:-1,length:90,depth:16,offset:20,height:7.6,rows:12},
    {id:'T5b',kind:'open',d:1685,side:-1,length:75,depth:15,offset:66,height:7.4,rows:12},
    {id:'T6',kind:'open',d:2050,side:-1,length:115,depth:15,offset:27,height:7.2,rows:12},
    {id:'T7',kind:'open',d:2315,side:-1,length:85,depth:15,offset:49,height:7.8,rows:13},
    {id:'T8',kind:'open',d:2500,side:-1,length:65,depth:16,offset:45,height:8.1,rows:13},
    {id:'T9',kind:'open',d:2730,side:-1,length:95,depth:16,offset:22,height:7.8,rows:12},
    {id:'T10a',kind:'open',d:3095,side:-1,length:90,depth:14,offset:24,height:7.2,rows:11},
    {id:'T10b',kind:'open',d:3240,side:-1,length:100,depth:14,offset:18,height:7.0,rows:11},
    {id:'T13',kind:'open',d:4830,side:-1,length:65,depth:16,offset:35,height:7.2,rows:11},
    {id:'T14',kind:'open',d:4625,side:-1,length:66,depth:14,offset:35,height:6.6,rows:10},
    // Building silhouettes are original game models based on aerial references.
    {id:'ring-boulevard',kind:'boulevard',d:75,side:-1,length:270,depth:24,offset:57,height:13.8},
    {id:'ring-arena',kind:'arena',d:250,side:-1,length:83,depth:56,offset:85,height:15.5},
    {id:'dorint-hotel',kind:'hotel',d:-105,side:-1,length:76,depth:23,offset:47,height:19.5,floors:5,variant:'cream'},
    {id:'congress-hotel',kind:'hotel',d:400,side:-1,length:68,depth:31,offset:61,height:21.8,floors:6,variant:'glass'},
    {id:'historic-paddock',kind:'historic',d:5010,side:1,length:66,depth:34,offset:32,height:7.4},
    {id:'medical-centre',kind:'utility',d:395,side:1,length:34,depth:18,offset:36,height:4.7},
    {id:'gp-paddock',kind:'paddock',d:135,side:1,length:260,depth:85,offset:47,height:6.8}
  ];
  const gpArchitectureCache=new WeakMap();
  function gpArchitecture(track){
    if(!track.geoReference||track.drag||track.nordschleifeDevelopment)return [];
    if(gpArchitectureCache.has(track))return gpArchitectureCache.get(track);
    const buildings=[];
    const generic=track.fictionalGP;
    const specs=generic?[
      {id:'pit-building',kind:'pit',d:140,side:1,length:230,depth:20,offset:21,height:12,bays:26},
      {id:'race-control',kind:'tower',d:292,side:1,length:18,depth:16,offset:22,height:23},
      {id:'main-grandstand',kind:'main',d:110,side:-1,length:210,depth:25,offset:19,height:14,rows:18},
      {id:'straight-grandstand',kind:'roofed',d:410,side:-1,length:138,depth:21,offset:24,height:11,rows:13},
      {id:'paddock',kind:'paddock',d:140,side:1,length:215,depth:55,offset:46,height:6.8},
      ...track.cornerMarkers.filter((_,i)=>i%3===0).map(({d},i)=>({id:'terrace-'+i,kind:'open',d:d-110,side:i%2?1:-1,length:55,depth:15,offset:39,height:7.2,rows:9}))
    ]:GP_ARCHITECTURE;
    for(const spec of specs){
      const {id,kind,d,side,length,depth,offset,height}=spec;
      const p=track.at(d),first=track.at(d-length/2),last=track.at(d+length/2);
      const heading=Math.atan2(last.x-first.x,last.z-first.z),s=Math.sin(heading),co=Math.cos(heading);
      const base=Math.max(first.y,last.y,p.y)+.08;
      const world=(u,v,h)=>[p.x+u*s+(offset+v)*side*co,base+h,p.z+u*co-(offset+v)*side*s];
      const footprint=[world(-length/2,0,0),world(length/2,0,0),world(length/2,depth,0),world(-length/2,depth,0)];
      const building={...spec,base,heading,footprint,chunks:[]};
      function chunk(start,end){
        const faces=[],coarseTerrace=[];
        const face=(points,color,lod=0)=>{faces.push({points:points.map(p=>world(...p)),color,lod});};
        const flat=(x0,x1,y0,y1,z,color,lod=0)=>face([[x0,y0,z],[x1,y0,z],[x1,y1,z],[x0,y1,z]],color,lod);
        const front=(x0,x1,v,z0,z1,color,lod=0)=>face([[x0,v,z0],[x1,v,z0],[x1,v,z1],[x0,v,z1]],color,lod);
        const sideFace=(u,v0,v1,z0,z1,color,lod=0)=>face([[u,v0,z0],[u,v1,z0],[u,v1,z1],[u,v0,z1]],color,lod);
        const box=(u0,u1,v0,v1,h0,h1,colors,lod=0)=>{
          const [top,frontCol,backCol=frontCol,edge=frontCol]=colors;
          front(u0,u1,v0,h0,h1,frontCol,lod);front(u0,u1,v1,h0,h1,backCol,lod);
          sideFace(u0,v0,v1,h0,h1,edge,lod);sideFace(u1,v0,v1,h0,h1,edge,lod);
          flat(u0,u1,v0,v1,h1,top,lod);
        };
        // Closed-volume structures use fixed levels; deep foundations prevent
        // floating modules where the road changes height.
        const end0=Math.abs(start+length*.5)<.01,end1=Math.abs(end-length*.5)<.01;
        const span=end-start;
        if(kind==='pit'){
          // Continuous multi-storey garage: pale concrete, recessed roller
          // doors, overhanging balcony and blue-grey glazed upper VIP level.
          box(start,end,0,depth,-6,4.6,['#9a9d97','#d5d6cd','#b2b5ae','#a4aaa4']);
          front(start,end,-.015,.15,3.8,'#465156');
          const spacing=length/spec.bays;
          const i0=Math.max(0,Math.floor((start+length/2)/spacing));
          const i1=Math.min(spec.bays,Math.ceil((end+length/2)/spacing));
          for(let i=i0;i<i1;i++){
            const l=Math.max(start,-length/2+i*spacing),h=Math.min(end,-length/2+(i+1)*spacing);
            if(h-l<.2)continue;
            front(l+.22,h-.22,-.035,.25,3.55,'#727b7d',1);
            front(l+.22,h-.22,-.055,3.13,3.45,'#c4c9c4',1);
            for(let j=1;j<=7;j++)front(l+.30,h-.30,-.064,.28+j*.36,.31+j*.36,'#49575d',2);
            front(l+.06,l+.25,-.08,0,4.28,'#bfc4bf',1);
            if(h-l>3)front(l+1,h-1,-.09,3.86,4.14,'#56656c',1);
          }
          box(start,end,-.15,depth,4.1,5.05,['#d7d9d4','#c0c6c4','#9da7a7','#a1aaab']);
          box(start,end,1.3,depth-1.0,5.05,10.75,['#8f9b9d','#4b626e','#aab5b4','#75898e']);
          front(start,end,1.28,5.5,9.95,'#526b77');
          // Glass modules and aluminum mullions remain geometric at oblique views.
          for(let x=start+.18;x<end-.1;x+=2.35){
            const x1=Math.min(end,x+2.18);
            front(x,x1,1.255,5.8,7.58,'#68838d',1);
            front(x,x1,1.253,7.92,9.7,'#57717f',1);
            front(x,x+.09,1.23,5.6,10.03,'#a4b3b5',1);
            front(x,x1,1.23,9.5,9.58,'#b2c2c1',2);
            if((Math.floor((x+length/2)/2.35)%3)===0)front(x+.12,x1-.1,1.24,6.12,6.33,'#c5c6ae',2);
          }
          box(start,end,-.75,depth+.2,10.7,11.38,['#d9dcd5','#aeb6b4','#bac1ba','#aeb5b4']);
          // Slightly sloping pale roof, raised skylight and mechanical vents.
          face([[start,-.65,11.38],[end,-.65,11.38],[end,depth+.15,12.85],[start,depth+.15,12.85]],'#dce0db');
          front(start,end,-.76,11.18,11.52,'#d7dbd5');
          front(start,end,depth+.16,11.25,12.85,'#aeb6b5');
          if(end0||end1)face([[end0?start:end,-.65,11.38],[end0?start:end,depth+.15,12.85],[end0?start:end,depth+.15,11.2],[end0?start:end,-.65,11.2]],'#c5cbc6');
          for(let x=start+2;x<end-2;x+=7)box(x,x+1.6,depth*.62,depth*.62+2.8,12.15,12.75,['#b7bebe','#858f90'],2);
          // Pit-apron outside doors. This is part of the building, not a raceable lane.
          flat(start,end,-1.05,0,.03,'#8a8e8a',1);
        }else if(kind==='tower'){
          const u0=start,u1=end;
          box(u0,u1,0,depth,-5,2.1,['#c2c6c1','#bfc4bf','#a4ada8','#a6b2b3']);
          box(u0+1.25,u1-1.25,1.4,depth-1.6,2.1,22.0,['#bfc8c7','#abb7b8','#819698','#9babaf']);
          // Horizontal control-floor bands with a tall glazed circulation spine.
          for(let j=0;j<6;j++){
            const y=2.5+j*3.1;
            front(u0+1.30,u1-1.30,1.37,y+.45,y+2.45,'#415d6b');
            sideFace(u1-1.22,1.45,depth-1.65,y+.45,y+2.45,'#4c6875',1);
            sideFace(u0+1.22,1.45,depth-1.65,y+.45,y+2.45,'#3b5560',1);
            front(u0+1.24,u1-1.24,1.23,y+2.45,y+2.88,'#d8dcd4');
            for(let x=u0+2.1;x<u1-1.8;x+=1.9)front(x,x+.13,1.32,y+.46,y+2.45,'#a3b3b6',1);
          }
          box(u0-.25,u1+.25,.4,depth-.5,21.8,25.0,['#dae1dc','#b9c9c9','#83979a','#9baeb0']);
          front(u0+.2,u1-.2,.37,22.3,24.45,'#344e5c');
          for(let x=u0+.5;x<u1-.4;x+=2.25)front(x,x+.15,.32,22.3,24.5,'#c2d0d0',1);
          box(u0-.55,u1+.55,.05,depth+.15,25,25.75,['#d5dcd5','#bbc4c0','#a4b1b1','#b7c1bc']);
          box(-.17,.17,depth*.65,depth*.65+.3,25.75,29,['#dce1dc','#657f87'],1);
          box(u0+3,u0+5.3,depth-4,depth-2,25.72,26.75,['#c7cecb','#8b9b9c'],1);
          // Small external staircase and equipment volume.
          box(u1-.95,u1-.2,depth-5,depth-1.5,0,21.4,['#b0bdbc','#84969a','#8e9b9e','#97a9aa']);
          for(let j=0;j<7;j++)sideFace(u1-.17,depth-4.9,depth-1.55,j*3+.4,j*3+.62,'#d4d8d3',1);
        }else if(['boulevard','arena','hotel','historic','utility','paddock'].includes(kind)){
          // Service compound and visitor architecture. Roofs, windows, columns
          // and transporters have real volume in the same world coordinates.
          const wall=['#d9ddd7','#aab5b5','#8c9da1','#b0bcbb'];
          const glass='#52717f',lightGlass='#829fa8',frame='#c8d3d1';
          const windows=(v,h0,h1,spacing=2.8,col=glass)=>{
            front(start,end,v,h0,h1,col);
            for(let u=start+.25;u<end-.25;u+=spacing){
              front(u,Math.min(end,u+spacing-.24),v-.024,h0+.17,h1-.17,lightGlass,1);
              front(u,u+.13,v-.045,h0,h1,frame,1);
              if(h1-h0>1.3)front(u,Math.min(end,u+spacing-.17),v-.05,h0+.34,h0+.40,'#b1c2c2',2);
            }
          };
          const roof=(h,over=.35)=>box(start,end,-over,depth+over,h,h+.40,['#dfe3dd','#b5c2c0','#a4b2b2','#b6c3c0']);
          if(kind==='boulevard'){
            // Continuous exhibition hall behind the main grandstand.
            box(start,end,0,depth,-6,3.8,['#b6beba','#a6b0ae','#919d9e','#9ba7a6']);
            box(start,end,.3,depth,3.8,height-.5,wall);
            windows(.26,4.7,9.1,3.15);
            front(start,end,.18,9.25,10.05,'#b4c3c4');
            windows(.22,10.1,12.0,3.15);
            box(start,end,-.55,depth+.2,3.6,4.12,['#d4d9d4','#c4cdca','#adb9b8']);
            roof(height-.48);
            // Long roof skylights, rooftop mechanical units and articulated
            // panel joints are modeled without copying branded facades.
            flat(start,end,depth*.40,depth*.55,height-.04,'#79919a',1);
            for(let u=start+.35;u<end-.1;u+=3.8)flat(u,u+.12,depth*.40,depth*.55,height-.024,'#c9d2ce',1);
            for(let u=start+2;u<end-3;u+=8.2)box(u,u+2.7,depth*.74,depth*.74+2,height-.1,height+.85,['#d0d5cf','#839596'],2);
          }else if(kind==='arena'){
            box(start,end,0,depth,-6,4.4,['#a9b5b3','#9eaaa9','#89999d']);
            box(start,end,.6,depth-.5,4.4,height-1.6,['#c3cccc','#7d9299','#a3afad','#9cacaf']);
            windows(.56,5.2,height-3.0,3.7);
            for(let u=start+.4;u<end;u+=4.4)box(u,u+.18,.13,.5,4.4,height-1.75,['#c8d1d1','#b8c5c6'],1);
            // Broad low-profile curved hall roof.
            const arch=v=>height-1.45+2.4*Math.sin(Math.PI*v/depth);
            for(let j=0;j<12;j++){
              const v0=j*depth/12,v1=(j+1)*depth/12;
              face([[start,v0,arch(v0)],[end,v0,arch(v0)],[end,v1,arch(v1)],[start,v1,arch(v1)]],j%3?'#d9dfdb':'#cbd5d2');
              if(end0||end1){const u=end0?start:end;face([[u,v0,height-1.65],[u,v1,height-1.65],[u,v1,arch(v1)],[u,v0,arch(v0)]],'#b4c2c1');}
            }
            front(start,end,-.24,height-1.8,height-1.36,'#d7e1dc');
          }else if(kind==='hotel'){
            const floors=spec.floors,fh=(height-2.7)/floors,cream=spec.variant==='cream';
            const plaster=cream?'#e0dbca':'#d0d7d2',shade=cream?'#b9b6aa':'#a3b2b2';
            box(start,end,0,depth,-6,2.7,['#bbc4be','#a6b4b1','#8c9da0']);
            box(start,end,.4,depth-.3,2.7,height-.7,[plaster,plaster,shade,shade]);
            for(let j=0;j<floors;j++){
              const h=2.7+j*fh,h1=h+fh;
              if(!cream){
                windows(.36,h+.35,h1-.40,2.8,'#486674');
                front(start,end,.23,h1-.44,h1-.12,'#bec9c6');
              }else{
                for(let u=start+.55;u<end-.6;u+=3.25){
                  const a=u,b=Math.min(end-.12,u+1.95);
                  front(a,b,.36,h+.48,h1-.50,'#597480');
                  front(a+.11,b-.11,.33,h+.56,h1-.58,'#78929b',1);
                  front((a+b)*.5,(a+b)*.5+.09,.30,h+.53,h1-.52,'#d0d1c5',1);
                  if(j>0)box(a-.18,b+.18,-.34,.4,h+.35,h+.48,['#c8c9bd','#b8beb9'],1);
                }
              }
              front(start,end,depth-.26,h+.38,h1-.42,cream?'#728790':'#627f88',1);
            }
            roof(height-.65,.24);
            if(end0||end1){const u=end0?start:end;for(let j=0;j<floors;j++)sideFace(u,depth*.23,depth*.79,3.05+j*fh,2.7+(j+1)*fh-.4,glass,1);}
            if(!cream)box(start,end,depth*.60,depth*.86,height-.24,height+1.0,['#d0d6d0','#9eaeae'],1);
          }else if(kind==='historic'){
            // Low traditional workshop rows, pale plaster and dark pitched roof.
            for(const [v0,v1] of [[0,12.0],[22,depth]]){
              box(start,end,v0,v1,-5,4.3,['#bfc4b9','#d6d2be','#aeb6af','#b9bdb2']);
              const mid=(v0+v1)*.5;
              face([[start,v0-.25,4.2],[end,v0-.25,4.2],[end,mid,6.65],[start,mid,6.65]],'#626c68');
              face([[start,mid,6.65],[end,mid,6.65],[end,v1+.25,4.2],[start,v1+.25,4.2]],'#77817b');
              if(end0||end1){const u=end0?start:end;face([[u,v0,4.3],[u,v1,4.3],[u,mid,6.65]],'#c4c6b7');}
              for(let u=start+.65;u<end-1.5;u+=5.8){
                front(u,Math.min(end-.12,u+4.1),v0-.03,.15,3.1,'#59615f');
                front(u+.2,Math.min(end-.15,u+3.9),v0-.055,2.63,2.98,'#8e9f9e',1);
              }
            }
            flat(start,end,12.0,22,.03,'#8b9086');
          }else if(kind==='utility'){
            box(start,end,0,depth,-5,height-.25,['#d9ded6','#e1e2d7','#bfc9bf','#cbd3ca']);
            front(start,end,-.035,2.95,3.2,'#809a8f');
            for(let u=start+.75;u<end-1.1;u+=4.3)front(u,Math.min(end-.2,u+2.6),-.06,1.08,2.55,'#789198',1);
            roof(height-.25);
          }else{
            // Paddock: one fixed paved compound with open central service aisles.
            // Every vehicle / hospitality unit stays in its own parking bay.
            // Geometry is subdivided to avoid massive depth-sorting polygons.
            front(start,end,0,-6,.025,'#727a72');
            front(start,end,depth,-6,.025,'#66746a');
            if(end0)sideFace(start,0,depth,-6,.025,'#747d73');
            if(end1)sideFace(end,0,depth,-6,.025,'#68766b');
            for(let v=0;v<depth;v+=5)flat(start,end,v,Math.min(depth,v+5),.03,Math.floor(v/5)%2?'#777f7e':'#797f7d');
            for(const v of [3,20,36,49,65,81])flat(start,end,v,v+.10,.055,'#bfc5ba',1);
            for(let u=start+.5;u<end-.5;u+=7.8){
              for(const v of [3,36,65])flat(u,u+.10,v,v+13,.058,'#d4d5c9',1);
            }
            const i=Math.round((start+length/2)/(length/Math.ceil(length/20)));
            if(span>14&&i!==0&&i!==5&&i!==9){
              const u=(start+end)/2,paint=['#d9e2dd','#c2d0d5','#b4c0c6','#e1ded1'][i%4];
              // Parked articulated race transporters: tyres, tractor, trailer,
              // chassis, glass, doors and contrasting lower trim.
              const truck=(v,col)=>{
                const x=u+(i%2?.9:-.9),t0=v+3.9,t1=v+16.8;
                box(x-1.22,x+1.22,v,t1,.38,1.0,['#333e42','#39454a']);
                box(x-1.28,x+1.28,t0,t1,1.0,4.05,['#d5dcd5',col,'#b0c1c1','#b9c9c7']);
                box(x-1.18,x+1.18,v,v+3.6,.7,3.45,['#b9c9cc',col,'#b1c0c2','#9cb0b6']);
                front(x-1.05,x+1.05,v-.03,2.00,3.09,'#415a67',1);
                sideFace(x+1.20,v+.20,v+1.9,2.0,3.07,'#4d6876',1);
                sideFace(x-1.20,v+.20,v+1.9,2.0,3.07,'#4d6876',1);
                for(const k of [1.0,3.05,13.4,14.55,15.7])for(const side of [-1,1]){
                  const xx=x+side*1.1;
                  box(xx-.23,xx+.23,v+k-.40,v+k+.40,.03,.87,['#303a3d','#232c31','#293439'],1);
                  sideFace(xx+side*.24,v+k-.19,v+k+.19,.25,.65,'#8d9a9c',2);
                }
                front(x-1.20,x+1.20,t1+.02,1.3,3.8,'#9dacac',1);
                front(x-.025,x+.025,t1+.04,1.3,3.8,'#5e7077',1);
                sideFace(x+1.29,t0+.5,t1-.4,1.2,1.48,'#526e7f',1);
              };
              truck(4,paint);
              if(i%3!==0)truck(49,['#c9d4d3','#e3dfd1','#9eafb8'][i%3]);
              // Modular hospitality pavilion with pitched fabric roof.
              const v0=24,v1=35,x0=start+1.1,x1=end-1.1,h=3.0;
              if(i%2===0){
                box(x0,x1,v0,v1,.06,h,['#d4dbd3','#cbd4ce','#a3b5b6','#b9c9c6']);
                for(let x=x0+.3;x<x1-.5;x+=3.1)front(x,Math.min(x1-.1,x+2.7),v0-.03,.65,2.55,'#6a8993',1);
                face([[x0,v0,h],[x1,v0,h],[x1,(v0+v1)*.5,4.15],[x0,(v0+v1)*.5,4.15]],'#e4e6dc');
                face([[x0,(v0+v1)*.5,4.15],[x1,(v0+v1)*.5,4.15],[x1,v1,h],[x0,v1,h]],'#d2dcd7');
              }else{
                for(let j=0;j<2;j++){
                  const x=u+(j?2.8:-2.8),v=68;
                  box(x-2.25,x+2.25,v,v+7.0,.04,2.5,['#d7ddd4','#c7d0c8','#afbcb8']);
                  face([[x-2.45,v-.2,2.5],[x+2.45,v-.2,2.5],[x,v+3.5,3.55]],'#e3e5dc');
                  face([[x+2.45,v-.2,2.5],[x+2.45,v+7.2,2.5],[x,v+3.5,3.55]],'#c8d5d1');
                  face([[x+2.45,v+7.2,2.5],[x-2.45,v+7.2,2.5],[x,v+3.5,3.55]],'#e0e4dc');
                  face([[x-2.45,v+7.2,2.5],[x-2.45,v-.2,2.5],[x,v+3.5,3.55]],'#ccd8d4');
                }
              }
            }
          }
        }else{
          // Grandstands: actual stepped terrace geometry, seat bands and aisle
          // stairs, with independent roof forms for the principal structures.
          const rows=spec.rows,frontDepth=kind==='main'?2.5:1.75,seatDepth=(depth-frontDepth-2.0)/rows;
          const terraceHeight=kind==='main'?height*.60:kind==='roofed'?height*.62:kind==='canopy'?height*.52:height*.80;
          const rise=terraceHeight/rows;
          box(start,end,0,depth,-6,.62,['#b0b1a6','#9a9e97','#9ca49a','#92988f']);
          // Build solid stepped risers across the whole bay. Seat colors and
          // stair treads are separate surfaces, avoiding painted flat stands.
          const firstSeatFace=faces.length;
          for(let j=0;j<rows;j++){
            const z=.64+j*rise, v=frontDepth+j*seatDepth,v1=v+seatDepth;
            flat(start,end,v,v1,z,'#a7ada7');
            front(start,end,v,z-rise,z,'#858d89');
            const left=start+.24,right=end-.24,aisle=span>7?1.15:.55;
            if(right-left>aisle+1){
              const seatLeft=left+aisle,seatRight=right;
              const seatColor=kind==='main'?['#365e77','#426c85','#547d92'][j%3]:kind==='canopy'?'#557d99':kind==='roofed'?(j%3===0?'#889da8':'#536d7f'):j%3===0?'#758e9d':'#526e7f';
              flat(seatLeft,seatRight,v+.16*seatDepth,v1-.11*seatDepth,z+.045,seatColor);
              front(seatLeft,seatRight,v1-.12*seatDepth,z+.045,z+.28,seatColor,1);
              for(let u=seatLeft+.46;u<seatRight-.1;u+=.49)flat(u,u+.06,v+.2*seatDepth,v1-.14*seatDepth,z+.052,'#293f4f55',2);
              // Aisle step stripes and handrails.
              front(left,seatLeft-.12,v,z-.06,z+.035,'#c7c9bd',1);
              if(j%3===0)box(seatLeft-.17,seatLeft-.10,v+.25*seatDepth,v+.31*seatDepth,z+.01,z+.93,['#dce1d8','#9daaa8'],2);
            }
          }
          // Four wide bands replace individual rows at long distances.
          // Preserve the outer profile, base, rear wall and distinctive roof.
          const lastSeatFace=faces.length;
          const bands=Math.min(4,rows);
          for(let j=0;j<bands;j++){
            const a=Math.floor(j*rows/bands),b=Math.floor((j+1)*rows/bands);
            const v=frontDepth+a*seatDepth,v1=frontDepth+b*seatDepth;
            const y=.64+a*rise,y1=.64+(b-1)*rise;
            const color=kind==='main'?'#426c85':kind==='canopy'?'#557d99':'#627d8c';
            const put=(p,color)=>coarseTerrace.push({points:p.map(q=>world(...q)),color,lod:0});
            put([[start,v,y],[end,v,y],[end,v1,y1],[start,v1,y1]],color);
            put([[start,v,y-rise],[end,v,y-rise],[end,v,y],[start,v,y]],'#858d89');
            put([[start+.25,v,y+.018],[start+1.15,v,y+.018],[start+1.15,v1,y1+.018],[start+.25,v1,y1+.018]],'#a7ada7');
          }
          // Store the exact original detail separately from its far proxy.
          coarseTerrace.start=firstSeatFace;coarseTerrace.end=lastSeatFace;
          const high=.64+terraceHeight;
          front(start,end,depth-1.95,high-.16,high+.65,'#bec6c0');
          front(start,end,depth,-5,high+.6,'#aeb7af');
          flat(start,end,depth-2,depth,high+.6,'#bec3b8');
          if(end0||end1){
            const u=end0?start:end;
            face([[u,0,-6],[u,depth,-6],[u,depth,high+.6],[u,frontDepth,.64],[u,0,.62]],'#8f9e98');
          }
          if(kind==='main'||kind==='roofed'){
            // White/silver cantilever roof, visibly higher toward the back.
            const frontH=height-1.0,backH=height+.12,frontV=-.6,backV=depth+.35;
            face([[start,frontV,frontH],[end,frontV,frontH],[end,backV,backH],[start,backV,backH]],'#dce0da');
            front(start,end,frontV,frontH-.34,frontH,'#adb9b8');
            front(start,end,backV,backH-.33,backH,'#aab5b2');
            if(end0||end1){
              const u=end0?start:end;
              face([[u,frontV,frontH-.34],[u,backV,backH-.33],[u,backV,backH],[u,frontV,frontH]],'#a6b5b6');
            }
            const colX=start+.5;
            box(colX-.18,colX+.18,depth-1.1,depth-.55,high,backH,['#d8dcd5','#b4c0c0','#a2b3b3'],1);
            face([[colX-.14,depth-.78,backH-.42],[colX+.14,depth-.78,backH-.42],[colX+.14,frontV+1,frontH-.32],[colX-.14,frontV+1,frontH-.32]],'#93a5a9',1);
            face([[colX-.12,depth-.82,high+1.15],[colX+.12,depth-.82,high+1.15],[colX+.12,depth*.48,(frontH+backH)*.5-.25],[colX-.12,depth*.48,(frontH+backH)*.5-.25]],'#8c9fa3',1);
            for(let x=start+.2;x<end-.05;x+=2.1){
              face([[x,frontV,frontH+.012],[x+.07,frontV,frontH+.012],[x+.07,backV,backH+.012],[x,backV,backH+.012]],'#9aabaa55',1);
            }
            if(kind==='main'){
              // Rear promenade and glass band below the covered terrace.
              front(start,end,depth+.015,2.15,4.2,'#59717a',1);
              for(let u=start+.4;u<end-.05;u+=2.8)front(u,u+.13,depth+.03,2.14,4.2,'#c3cdca',1);
            }
          }else if(kind==='canopy'){
            // T4a: recognizable shallow oval tensile canopy. This roof is
            // modelled separately from the stepped base, not a billboard.
            const centerV=depth*.51,rx=length*.51,rz=depth*.64;
            const dome=(u,v)=>height-2.15+1.95*Math.sqrt(Math.max(0,1-(u/rx)**2-((v-centerV)/rz)**2));
            const angular=24;
            for(let j=0;j<angular;j++){
              const a=j/angular*Math.PI*2,b=(j+1)/angular*Math.PI*2;
              const x=rx*Math.cos((a+b)*.5);
              if(x<start-.01||x>end+.01)continue;
              for(let ring=0;ring<4;ring++){
                const r0=ring/4,r1=(ring+1)/4,point=(r,t)=>{const u=rx*r*Math.cos(t),v=centerV+rz*r*Math.sin(t);return [u,v,dome(u,v)]};
                face([point(r0,a),point(r1,a),point(r1,b),point(r0,b)],j%3===0?'#d4deda':'#e5e9e3');
              }
              const u=rx*Math.cos(a),v=centerV+rz*Math.sin(a);
              if(j%4===0){
                const cu=rx*.69*Math.cos(a),cv=centerV+rz*.75*Math.sin(a);
                const foot=Math.max(.65,((cv-frontDepth)/seatDepth)*rise);
                face([[cu-.16,cv,foot],[cu+.16,cv,foot],[u+.11,v,dome(u,v)-.15],[u-.11,v,dome(u,v)-.15]],'#95a8ae',1);
              }
            }
          }
          // Fencing / access railing along the front terrace.
          front(start,end,.15,.82,1.68,'#90a4a177',1);
          for(let x=start+.35;x<end;x+=3.0)box(x,x+.08,.08,.17,.62,1.85,['#d2d7cf','#8e9d98'],2);
        }
        // Depth sort small chunks, not one monolithic structure. World-space
        // face positions are static; only projection and LOD change per frame.
        const center=world((start+end)*.5,depth*.5,height*.4);
        const radius=Math.hypot((end-start)*.5+3,depth*.65+3,height*.65+6);
        const farFaces=coarseTerrace.length?[...faces.slice(0,coarseTerrace.start).filter(f=>f.lod===0),...coarseTerrace,...faces.slice(coarseTerrace.end).filter(f=>f.lod===0)]:null;
        building.chunks.push({center,radius,faces,farFaces});
      }
      const parts=kind==='tower'||kind==='canopy'?1:Math.ceil(length/(kind==='paddock'?20:kind==='pit'||kind==='boulevard'?17:12));
      for(let i=0;i<parts;i++)chunk(-length/2+i*length/parts,-length/2+(i+1)*length/parts);
      buildings.push(building);
    }
    gpArchitectureCache.set(track,buildings);
    return buildings;
  }
  function queueGPArchitecture(c,track,pose,layers,quality){
    const buildings=gpArchitecture(track),sin=Math.sin(pose.yaw),cos=Math.cos(pose.yaw),f=pose.focal;
    const projectPoint=([x,y,z])=>{const dx=x-pose.x,dz=z-pose.z;return {x:cos*dx-sin*dz,y:pose.y-y,z:sin*dx+cos*dz};};
    const screen=p=>[W*.5+p.x*f/p.z,pose.horizon+p.y*f/p.z];
    for(const building of buildings)for(const chunk of building.chunks){
      const p=projectPoint(chunk.center),r=chunk.radius;
      if(p.z+r<PIX_NEAR||p.z-r>530||Math.abs(p.x)-r>Math.max(1,p.z+r)*1.12)continue;
      const distance=Math.hypot(chunk.center[0]-pose.x,chunk.center[2]-pose.z);
      if(distance-r>570)continue;
      const maxLod=distance<quality.archNear?2:distance<quality.archMid?1:0;
      for(const face of maxLod===0&&chunk.farFaces?chunk.farFaces:gpFaces(chunk,maxLod)){
        if(face.lod>maxLod)continue;
        const raw=face.points.map(projectPoint),points=clipped(raw);
        if(points.length<3)continue;
        const xy=points.map(screen);
        if(xy.every(p=>p[0]<-70)||xy.every(p=>p[0]>W+70)||xy.every(p=>p[1]<-65)||xy.every(p=>p[1]>H+70))continue;
        const area=xy.reduce((a,p,i)=>{const q=xy[(i+1)%xy.length];return a+p[0]*q[1]-p[1]*q[0]},0);
        if(Math.abs(area)<(face.lod===2?1.2:face.lod===1?.60:.22))continue;
        // Interleave visible building faces with other objects, rather than
        // sorting an entire grandstand by its centre behind/in front of cars.
        const depth=points.reduce((a,p)=>a+p.z,0)/points.length;
        layers.push({depth,kind:'architecture',xy,color:gpTone(face.color,depth,gpLight(face))});
      }
    }
  }

  // Fixed, original scene geometry. Coordinates in the game's local metric
  // frame, not surveyed geographic features. The race physics is untouched.
  const GP_ROADS=[
    {id:'B258',width:8.4,main:true,points:[[-1120,-730],[-920,-720],[-800,-704],[-720,-698],[-695,-693],[-600,-643],[-515,-603],[-450,-520],[-350,-457],[-220,-382],[-130,-390],[-45,-345],[70,-275],[205,-155],[340,-30]]},
    {id:'west-service',width:5.8,points:[[-920,-720],[-850,-690],[-835,-550],[-845,-380],[-860,-220],[-792,-95],[-660,65],[-525,148],[-370,182],[-202,196],[-90,332],[80,370],[250,305],[270,165],[240,40],[340,-30]]},
    {id:'east-service',width:6.4,points:[[-220,-382],[-220,-477],[-310,-590],[-340,-710],[-342,-820],[-362,-1000],[-460,-1125],[-605,-1240],[-745,-1390],[-1010,-1430],[-1150,-1320]]},
    {id:'C-parking-access',width:5.2,points:[[-835,-550],[-890,-690],[-900,-825],[-975,-1010],[-1100,-1180],[-1150,-1320]]},
    {id:'infield-service',width:4.7,points:[[-405,-344],[-380,-320],[-335,-255],[-295,-185],[-292,-126],[-298,-64],[-310,-34],[-290,-15],[-264,-11],[-240,10]]}
  ];
  const GP_PARKING=[
    ['B1',-183,-420,75,45],['B2',-465,-563,66,60],
    ['B2a',-422,-668,100,58],['B3',-250,-515,120,65],
    ['B5',-345,-820,110,75],['C4',-881,-850,92,65],
    ['C8',-855,-538,105,66],['D5',-850,-168,100,64],
    ['D7',-487,130,70,44],['A1',228,-25,92,68],['A6',44,-207,60,55]
  ];
  // Broad woodland boundaries and open fields are authored from aerial
  // references. They are illustrative land-cover polygons, not surveyed trees.
  const GP_WOODLANDS=[
    {id:'dunlop-south',mix:.24,density:.91,p:[[-1125,-1550],[-730,-1545],[-653,-1445],[-721,-1325],[-815,-1292],[-897,-1368],[-1020,-1350],[-1086,-1225],[-1208,-1300]]},
    {id:'dunlop-west',mix:.55,density:.86,p:[[-1450,-1370],[-1160,-1470],[-1092,-1310],[-1062,-1140],[-1000,-1002],[-1070,-915],[-1240,-875],[-1430,-980]]},
    {id:'muellenbach-east',mix:.37,density:.83,p:[[-507,-1350],[-362,-1310],[-248,-1100],[-292,-990],[-439,-1030],[-548,-1140],[-650,-1250]]},
    {id:'schumacher-west',mix:.45,density:.80,p:[[-1080,-1040],[-977,-963],[-969,-797],[-1000,-695],[-1140,-610],[-1300,-657],[-1450,-822],[-1380,-1000]]},
    {id:'muellenbach-strip',mix:.27,density:.77,p:[[-810,-1018],[-795,-942],[-790,-868],[-770,-802],[-790,-735],[-841,-773],[-873,-860],[-887,-959]]},
    {id:'ford-east',mix:.32,density:.71,p:[[-540,-920],[-475,-944],[-409,-891],[-414,-745],[-462,-703],[-517,-749]]},
    {id:'ford-west',mix:.52,density:.76,p:[[-702,-870],[-677,-820],[-681,-724],[-635,-658],[-655,-590],[-716,-588],[-772,-661],[-795,-770]]},
    {id:'bit-west',mix:.56,density:.83,p:[[-1450,-620],[-1190,-640],[-1045,-566],[-971,-480],[-910,-375],[-952,-231],[-1130,-190],[-1350,-280]]},
    {id:'advan-north',mix:.35,density:.74,p:[[-1050,-108],[-934,-99],[-833,22],[-771,96],[-710,205],[-820,405],[-1110,480],[-1240,260]]},
    {id:'ngk-north',mix:.45,density:.65,p:[[-390,250],[-190,295],[-128,390],[12,435],[158,420],[300,476],[414,610],[-80,650],[-430,520]]},
    {id:'arena-east',mix:.27,density:.66,p:[[-112,-730],[18,-704],[202,-612],[303,-460],[387,-373],[285,-305],[169,-346],[24,-420],[-87,-518]]},
    {id:'eifel-east',mix:.53,density:.81,p:[[365,-1400],[610,-1450],[620,-720],[468,-576],[315,-625],[160,-770],[134,-1060]]}
  ];
  const GP_MEADOWS=[
    {id:'arena-infield',p:[[-632,-298],[-560,-313],[-490,-374],[-471,-312],[-510,-255],[-594,-250]]},
    {id:'ford-field',p:[[-526,-670],[-398,-708],[-321,-655],[-313,-484],[-424,-482]]},
    {id:'dunlop-infield',p:[[-954,-1218],[-923,-1200],[-850,-1102],[-793,-1066],[-818,-1160],[-878,-1242]]},
    {id:'central-meadows',p:[[-668,-400],[-624,-492],[-641,-626],[-704,-736],[-739,-652],[-723,-540]]},
    {id:'back-straight-field',p:[[-530,65],[-398,85],[-249,131],[-253,205],[-418,193],[-560,145]]},
    {id:'outer-fields',p:[[80,-1120],[320,-1080],[337,-856],[170,-785],[-20,-857]]}
  ];
  function polygonContains(poly,x,z){
    let inside=false;
    for(let i=0,j=poly.length-1;i<poly.length;j=i++){
      const a=poly[i],b=poly[j];
      if((a[1]>z)!==(b[1]>z)&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])inside=!inside;
    }return inside;
  }
  const gpLandCover=(x,z)=>{
    if(GP_MEADOWS.some(p=>polygonContains(p.p,x,z)))return 'meadow';
    return GP_WOODLANDS.find(p=>polygonContains(p.p,x,z))?.id||'grass';
  };
  function gpVegetation(track,env,buildings){
    const trees=[],shrubs=[],cells=new Map(),cellSize=64;
    const clamp=M.clamp;
    const rand=(x,z,s)=>seeded(x*8191+z*131071+s*31337);
    function rectDistance(b,x,z){
      const a=b.footprint,dx=a[1][0]-a[0][0],dz=a[1][2]-a[0][2],ex=a[3][0]-a[0][0],ez=a[3][2]-a[0][2];
      const u=((x-a[0][0])*dx+(z-a[0][2])*dz)/b.length,v=((x-a[0][0])*ex+(z-a[0][2])*ez)/b.depth;
      return Math.hypot(Math.max(-u,0,u-b.length),Math.max(-v,0,v-b.depth));
    }
    function segmentDistance(x,z,a,b){
      const dx=b[0]-a[0],dz=b[1]-a[1],t=clamp(((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz||1),0,1);
      return Math.hypot(x-a[0]-t*dx,z-a[1]-t*dz);
    }
    function clearance(x,z){
      const n=env.nearest(x,z);
      let margin=n.distance-n.edge-3;
      for(const b of buildings)margin=Math.min(margin,rectDistance(b,x,z)-3);
      for(const lot of env.lots)margin=Math.min(margin,Math.hypot(Math.max(0,Math.abs(x-lot.x)-lot.w/2),Math.max(0,Math.abs(z-lot.z)-lot.h/2))-2);
      for(const road of env.roads)for(let i=1;i<road.points.length;i++)
        margin=Math.min(margin,segmentDistance(x,z,road.points[i-1],road.points[i])-road.width/2-2);
      // The pit lane is not part of the racing collision corridor.
      const e=renderEdge(track,n.p.d,n.side<0?-1:1);
      if(e.pit>0)margin=Math.min(margin,n.distance-(e.pitOuter??e.barrier)-2);
      return margin;
    }
    // A jittered world grid provides a minimum spacing without random
    // re-seeding, independent of camera or render frame.
    const add=(arr,x,z,h,r,kind,variant,zone)=>{
      if(clearance(x,z)<r+.8)return false;
      const item={x,z,y:env.groundHeight(x,z),h,r,kind,variant,zone};
      arr.push(item);const key=Math.floor(x/cellSize)+':'+Math.floor(z/cellSize);
      if(!cells.has(key))cells.set(key,[]);
      cells.get(key).push(item);return true;
    };
    for(let j=-146;j<=72;j++)for(let i=-135;i<=58;i++){
      const x=i*10.8+(rand(i,j,1)-.5)*7.3,z=j*10.8+(rand(i,j,2)-.5)*7.3;
      const zone=track.fictionalGP?null:GP_WOODLANDS.find(p=>polygonContains(p.p,x,z));
      if(!zone||gpLandCover(x,z)==='meadow'||rand(i,j,3)>zone.density)continue;
      // Fir stands remain narrow and tall; deciduous stands have broad crowns.
      const fir=rand(i,j,4)<zone.mix,h=fir?12+rand(i,j,5)*11:8.5+rand(i,j,5)*9.5,r=h*(fir?.19:.31)*( .86+rand(i,j,6)*.28);
      add(trees,x,z,h,r,fir?'fir':'oak',Math.floor(rand(i,j,7)*8),zone.id);
    }
    // Sparse roadside copse and scrub. Start/finish and the infield remain
    // deliberately open; the low hairpin is framed by denser forest.
    const belts=track.fictionalGP?track.cornerMarkers.filter((_,i)=>i%2===0).flatMap(({d},i)=>[[Math.max(500,d-160),Math.min(track.length-220,d+100),i%2?-1:1,20],[Math.max(500,d-100),Math.min(track.length-220,d+100),i%2?1:-1,45]]):[[1350,1750,-1,22],[1900,2370,1,18],[2310,2650,-1,12],[2630,3070,-1,18],[3060,3500,1,14],[3660,4100,-1,22],[4300,4470,-1,34]];
    for(const [from,to,side,offset] of belts)for(let d=from;d<to;d+=13){
      const p=track.at(d),edge=R.barrier(track,d,side),dist=edge+offset+seeded(d*.91)*14,x=p.x+Math.cos(p.heading)*dist*side,z=p.z-Math.sin(p.heading)*dist*side;
      if((!track.fictionalGP&&gpLandCover(x,z)!=='grass')||seeded(d*.44)<.30||trees.some(q=>(q.x-x)**2+(q.z-z)**2<72))continue;
      const h=7+seeded(d*.3)*7,r=h*.29;
      add(trees,x,z,h,r,'oak',Math.floor(seeded(d*4.1)*8),'copse');
    }
    for(let d=510;d<track.length-180;d+=9){
      const p=track.at(d);
      for(const side of [-1,1]){
        const edge=R.barrier(track,d,side),distance=edge+5.0+seeded(d+side*7)*4.5;
        const x=p.x+Math.cos(p.heading)*distance*side,z=p.z-Math.sin(p.heading)*distance*side;
        if((!track.fictionalGP&&gpLandCover(x,z)==='meadow')||seeded(d*side*.17)<.36)continue;
        if(trees.some(q=>(q.x-x)**2+(q.z-z)**2<q.r*q.r))continue;
        const h=.55+seeded(d+side)*1.25;
        add(shrubs,x,z,h,h*.73,'shrub',Math.floor(seeded(d*side)*8),'verge');
      }
    }
    return {trees,shrubs,cells,cellSize,clearance,woodlands:track.fictionalGP?[]:GP_WOODLANDS,meadows:track.fictionalGP?[]:GP_MEADOWS};
  }
  const gpShadowCache=new WeakMap();
  function gpShadow(t,env){
    if(gpShadowCache.has(t))return gpShadowCache.get(t);
    const reach=t.h*.64,dx=.81,dz=.586,rx=-dz,rz=dx;
    const points=[];
    for(let i=0;i<8;i++){
      const a=i*Math.PI/4,u=reach*.43+Math.cos(a)*(reach*.46+t.r*.32),v=Math.sin(a)*t.r*.69;
      const x=t.x+u*dx+v*rx,z=t.z+u*dz+v*rz;
      points.push([x,env.groundHeight(x,z)+.035,z]);
    }
    gpShadowCache.set(t,points);return points;
  }
  function queueGPVegetation(c,env,pose,layers,quality){
    const v=env.vegetation,sin=Math.sin(pose.yaw),cos=Math.cos(pose.yaw),f=pose.focal;
    const range=quality.trees,cx=Math.floor(pose.x/v.cellSize),cz=Math.floor(pose.z/v.cellSize),r=Math.ceil(range/v.cellSize);
    const candidates=[];
    for(let j=cz-r;j<=cz+r;j++)for(let i=cx-r;i<=cx+r;i++){
      const list=v.cells.get(i+':'+j);if(!list)continue;
      for(const t of list){
        const dx=t.x-pose.x,dz=t.z-pose.z,z=sin*dx+cos*dz,x=cos*dx-sin*dz;
        if(z<PIX_NEAR||z>range||Math.abs(x)>z*1.03+t.r)continue;
        const scale=f/z,h=t.h*scale,w=t.r*2*scale;
        if(h<1.6||t.kind==='shrub'&&z>quality.scrub)continue;
        const sx=W*.5+x*scale,sy=pose.horizon+(pose.y-t.y)*scale;
        if(sx+w/2<-55||sx-w/2>W+55||sy-h>H+55||sy<-45)continue;
        // Thin out distant trees deterministically; retain coherent canopies.
        if(z>quality.thin&&t.variant%2===1)continue;
        if(quality===GP_QUALITY.low&&z>340&&t.variant%4!==0)continue;
        candidates.push({t,z,sx,sy,h,w,scale});
      }
    }
    // Ground-contact shadows use actual terrain heights, not flat screen
    // ellipses which floated in front of trees on slopes.
    for(const q of candidates){
      const {t,sx,sy,h,w,z}=q;
      if(z<quality.shadows&&w>5){
        const raw=gpShadow(t,env).map(([x,y,z])=>{const dx=x-pose.x,dz=z-pose.z;return {x:cos*dx-sin*dz,y:pose.y-y,z:sin*dx+cos*dz};});
        const shadow=clipped(raw).map(p=>[W*.5+p.x*f/p.z,pose.horizon+p.y*f/p.z]);
        if(shadow.length>=3)layers.push({depth:z+.03,kind:'shadow',xy:shadow,color:'#283b303b'});
      }
      layers.push({depth:z,kind:'vegetation',paint(){S.gpPlant(c,t.kind,t.variant,sx,sy,w,h,z);}});
    }
  }

  // Exact nearest-neighbour KD tree, with original source order as the
  // tie breaker. No terrain positions, heights or vegetation change.
  function buildNearestIndex(samples){
    const rows=samples.map((p,i)=>({p,i}));
    function build(items,axis){
      if(!items.length)return null;
      const key=axis?'z':'x';
      items.sort((a,b)=>a.p[key]-b.p[key]||a.i-b.i);
      const mid=items.length>>1;
      return {...items[mid],key,left:build(items.slice(0,mid),1-axis),right:build(items.slice(mid+1),1-axis)};
    }
    const root=build(rows,0);
    return (x,z)=>{
      let best=null,sq=Infinity,index=Infinity;
      function visit(node){
        if(!node)return;
        const p=node.p,dx=x-p.x,dz=z-p.z,ds=dx*dx+dz*dz;
        if(ds<sq||ds===sq&&node.i<index){best=p;sq=ds;index=node.i;}
        const delta=node.key==='x'?dx:dz;
        visit(delta<0?node.left:node.right);
        if(delta*delta<=sq)visit(delta<0?node.right:node.left);
      }
      visit(root);return best;
    };
  }
  const gpEnvironmentCache=new WeakMap();
  function gpEnvironment(track){
    if(!track.geoReference||track.drag)return null;
    if(track.nordschleifeDevelopment)return track.gpEnvironment?.()||null;
    if(gpEnvironmentCache.has(track))return gpEnvironmentCache.get(track);
    const buildings=gpArchitecture(track),samples=[];
    for(let d=0;d<track.length;d+=8){
      const p=track.at(d);
      samples.push({...p,d,left:R.barrier(track,d,-1),right:R.barrier(track,d,1)});
    }
    const clamp=M.clamp,lerp=(a,b,t)=>a+(b-a)*t,smooth=t=>{t=clamp(t,0,1);return t*t*(3-2*t);};
    const nearestPoint=buildNearestIndex(samples);
    function nearest(x,z){
      const p=nearestPoint(x,z),sq=(x-p.x)**2+(z-p.z)**2;
      const side=(x-p.x)*Math.cos(p.heading)-(z-p.z)*Math.sin(p.heading);
      return {p,distance:Math.sqrt(sq),edge:side<0?p.left:p.right,side};
    }
    function trackGround(x,z,n){
      const index=Math.min(samples.length-1,Math.round(n.p.d/8));
      let best=Infinity,d=n.p.d;
      for(let j=-1;j<=0;j++){
        const a=samples[(index+j+samples.length)%samples.length],b=samples[(index+j+1+samples.length)%samples.length];
        const dx=b.x-a.x,dz=b.z-a.z,len=dx*dx+dz*dz;
        const t=clamp(((x-a.x)*dx+(z-a.z)*dz)/(len||1),0,1);
        const q=(x-a.x-t*dx)**2+(z-a.z-t*dz)**2;
        if(q<best){best=q;d=a.d+t*((b.d-a.d+track.length)%track.length);}
      }
      return track.heightAt?track.heightAt(d):track.at(d).y;
    }
    function rawHeight(x,z,n=nearest(x,z)){
      // The exact weight is zero immediately next to the road. Skip
      // hundreds of distant elevation samples in this common case.
      if(n.distance<=n.edge+4)return trackGround(x,z,n)-.09;
      let sum=0,weights=0;
      for(let i=0;i<samples.length;i+=6){
        const p=samples[i],d2=(p.x-x)**2+(p.z-z)**2,w=1/(2500+d2)**1.55;
        sum+=p.y*w;weights+=w;
      }
      const hill=3.1*Math.sin(x*.0064+z*.0025)+2.2*Math.cos(z*.008-x*.002)+1.4*Math.sin((x-z)*.013);
      const far=sum/weights+hill;
      const t=smooth((n.distance-n.edge-4)/110);
      return lerp(trackGround(x,z,n)-.09,far,t);
    }
    const pads=buildings.map(b=>{
      const a=b.footprint,dx=a[1][0]-a[0][0],dz=a[1][2]-a[0][2],ex=a[3][0]-a[0][0],ez=a[3][2]-a[0][2];
      return {x:a[0][0],z:a[0][2],dx,dz,ex,ez,l:b.length,w:b.depth,y:b.base-.08};
    });
    const localPoint=(d,side)=>{const p=track.at(d);return [p.x+Math.cos(p.heading)*side,p.z-Math.sin(p.heading)*side];};
    const venueParking=track.fictionalGP?[['paddock-parking',...localPoint(140,126),70,85],['spectator-parking',...localPoint(170,-85),80,85]]:GP_PARKING;
    const lots=venueParking.map(([id,x,z,w,h])=>({id,x,z,w,h,y:rawHeight(x,z)}));
    const venueRoads=track.fictionalGP?[{id:'paddock-access',width:5.8,points:[localPoint(10,110),localPoint(140,110),localPoint(300,110)]},{id:'spectator-access',width:5.2,points:[localPoint(10,-65),localPoint(170,-65),localPoint(300,-65)]}]:GP_ROADS;
    function height(x,z){
      const n=nearest(x,z);let y=rawHeight(x,z,n);
      if(n.distance<n.edge+2.0)return trackGround(x,z,n)-.09;
      let blend=0,target=y;
      for(const p of pads){
        const rx=x-p.x,rz=z-p.z,u=(rx*p.dx+rz*p.dz)/p.l,v=(rx*p.ex+rz*p.ez)/p.w;
        const outside=Math.hypot(Math.max(-u,0,u-p.l),Math.max(-v,0,v-p.w));
        const w=1-smooth(outside/17);
        if(w>blend){blend=w;target=p.y;}
      }
      for(const p of lots){
        const outside=Math.hypot(Math.max(0,Math.abs(x-p.x)-p.w/2),Math.max(0,Math.abs(z-p.z)-p.h/2));
        const w=1-smooth(outside/19);
        if(w>blend){blend=w;target=p.y;}
      }
      return lerp(y,target,blend*smooth((n.distance-n.edge-2)/7));
    }
    // A regular connected mesh, shared vertices and triangle-level lighting.
    // 24 metre sampling is sufficient for the distant surroundings; the
    // existing road ribbon remains the high-resolution near-field geometry.
    const spacing=24;
    const x0=track.fictionalGP?Math.floor((Math.min(...samples.map(p=>p.x))-420)/spacing)*spacing:-1512;
    const z0=track.fictionalGP?Math.floor((Math.min(...samples.map(p=>p.z))-420)/spacing)*spacing:-1680;
    const nx=track.fictionalGP?Math.ceil((Math.max(...samples.map(p=>p.x))+420-x0)/spacing):89;
    const nz=track.fictionalGP?Math.ceil((Math.max(...samples.map(p=>p.z))+420-z0)/spacing):101;
    const coverAt=(x,z)=>track.fictionalGP?(Math.sin(x*.017+z*.007)+Math.cos(z*.012-x*.005)>.5?'meadow':'grass'):gpLandCover(x,z);
    const vertices=[],terrain=[];
    for(let j=0;j<=nz;j++)for(let i=0;i<=nx;i++){
      const x=x0+i*spacing,z=z0+j*spacing;vertices.push([x,height(x,z),z]);
    }
    const face=(points,color,lod=0)=>({points,color,lod});
    const terrainShade=(a,b,c,i,j)=>{
      const dx=(b[1]-a[1])/spacing,dz=(c[1]-a[1])/spacing;
      const shade=clamp(Math.round(5+10*dx-7*dz+seeded(i*311+j*71)*8),-5,17);
      const cover=coverAt((a[0]+b[0]+c[0])/3,(a[2]+b[2]+c[2])/3);
      const base=track.theme==='solara-gp'?(cover==='meadow'?[149,146,91]:[116,132,76]):cover==='meadow'?[108,134,74]:cover==='grass'?[91,119,72]:[65,90,54];return '#'+base.map(v=>clamp(v+shade,0,255).toString(16).padStart(2,'0')).join('');
    };
    for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){
      const k=j*(nx+1)+i,a=vertices[k],b=vertices[k+1],c=vertices[k+nx+1],d=vertices[k+nx+2];
      terrain.push({center:[a[0]+spacing/2,(a[1]+b[1]+c[1]+d[1])/4,a[2]+spacing/2],radius:spacing*.83,
        faces:[face([a,b,c],terrainShade(a,b,c,i,j)),face([b,d,c],terrainShade(d,c,b,i,j))]});
    }
    // Coarsen smooth 4x4 terrain blocks only at a distance. All original
    // boundary vertices remain in the fan, so adjacent levels share edges.
    // Reject heterogeneous land cover and blocks with large vertical error.
    const terrainFar=[],blockSize=4;
    for(let j=0;j+blockSize<=nz;j+=blockSize)for(let i=0;i+blockSize<=nx;i+=blockSize){
      const size=blockSize,at=(u,v)=>vertices[(j+v)*(nx+1)+i+u];
      const border=[];
      for(let u=0;u<size;u++)border.push(at(u,0));
      for(let v=0;v<size;v++)border.push(at(size,v));
      for(let u=size;u>0;u--)border.push(at(u,size));
      for(let v=size;v>0;v--)border.push(at(0,v));
      const center=at(2,2),cover=coverAt(center[0],center[2]),fine=[];
      for(let v=0;v<size;v++)for(let u=0;u<size;u++)fine.push(terrain[(j+v)*nx+i+u]);
      // Conservative: the whole block must be uniform land cover, and
      // approximate fan surface must differ little from each fine vertex.
      const fan=border.map((p,k)=>[center,p,border[(k+1)%border.length]]);
      const sample=(x,z)=>{
        for(const [a,b,c] of fan){
          const ux=b[0]-a[0],uz=b[2]-a[2],vx=c[0]-a[0],vz=c[2]-a[2],dx=x-a[0],dz=z-a[2],det=ux*vz-uz*vx;
          const u=(dx*vz-dz*vx)/det,v=(ux*dz-uz*dx)/det;
          if(u>=-1e-8&&v>=-1e-8&&u+v<=1+1e-8)return a[1]+u*(b[1]-a[1])+v*(c[1]-a[1]);
        }
        return NaN;
      };
      let maxError=0,uniform=true;
      for(let v=0;v<=size;v++)for(let u=0;u<=size;u++){
        const p=at(u,v);
        if(coverAt(p[0],p[2])!==cover)uniform=false;
        maxError=Math.max(maxError,Math.abs(sample(p[0],p[2])-p[1]));
      }
      if(!uniform||!Number.isFinite(maxError)||maxError>1.1)continue;
      // Do not change ground under the track, buildings or other paved areas.
      if(fine.some(c=>{const [x,,z]=c.center,n=nearest(x,z);return n.distance<n.edge+35;}))continue;
      // Preserve exact fine geometry under road infrastructure. Conservative
      // block AABB checks also cover building foundations and parking corners.
      const [x0,,z0]=at(0,0),[x1,,z1]=at(size,size);
      const overlaps=(ax,az,bx,bz)=>x0<=bx&&x1>=ax&&z0<=bz&&z1>=az;
      if(buildings.some(b=>{
        const xs=b.footprint.map(p=>p[0]),zs=b.footprint.map(p=>p[2]);
        return overlaps(Math.min(...xs)-4,Math.min(...zs)-4,Math.max(...xs)+4,Math.max(...zs)+4);
      })||lots.some(p=>overlaps(p.x-p.w/2-4,p.z-p.h/2-4,p.x+p.w/2+4,p.z+p.h/2+4))||
      venueRoads.some(r=>r.points.slice(1).some((b,k)=>{
        const a=r.points[k],m=r.width/2+4;
        return overlaps(Math.min(a[0],b[0])-m,Math.min(a[1],b[1])-m,Math.max(a[0],b[0])+m,Math.max(a[1],b[1])+m);
      })))continue;
      const chunk={center,radius:Math.hypot(size*spacing/2,size*spacing/2)+4,
        faces:fan.map(([a,b,c],k)=>face([a,b,c],terrainShade(a,b,c,i+k,j))),fine,border,maxError};
      for(const cell of fine)cell.coarse=chunk;
      terrainFar.push(chunk);
    }
    const roads=[],ground=[],elevated=[];
    function makeChunk(faces,center,radius,bridge=false){
      (bridge?elevated:ground).push({faces,center,radius});
    }
    function stripRoad(spec){
      const pts=[];
      for(let i=0;i<spec.points.length-1;i++){
        const a=spec.points[i],b=spec.points[i+1],n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/6);
        for(let j=0;j<n;j++){const f=j/n;pts.push([lerp(a[0],b[0],f),lerp(a[1],b[1],f)]);}
      }
      pts.push(spec.points.at(-1));
      let distance=0;
      const rows=pts.map(([x,z],i)=>{
        if(i)distance+=Math.hypot(x-pts[i-1][0],z-pts[i-1][1]);
        const a=pts[Math.max(0,i-1)],b=pts[Math.min(pts.length-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1]);
        const n=nearest(x,z);return {x,z,distance,normal:[(b[1]-a[1])/l,-(b[0]-a[0])/l],y:height(x,z)+.12,margin:n.distance-n.edge,trackY:n.p.y,trackD:n.p.d,bridge:false};
      });
      // Only B258 crosses the race surface. The two road crossings are
      // connected by a raised, graded deck; never paint a road across asphalt.
      if(spec.main){
        const crossings=rows.filter(p=>p.margin<spec.width/2+3);
        if(crossings.length){
          const from=crossings[0].distance-8,to=crossings.at(-1).distance+8;
          const deck=Math.max(...crossings.map(p=>p.trackY))+6.7;
          for(const row of rows){
            const w=smooth(Math.min((row.distance-from+72)/72,(to+72-row.distance)/72));
            row.y=lerp(row.y,Math.max(row.y,deck),w);
            row.bridge=row.distance>=from&&row.distance<=to;
          }
        }
      }
      const half=spec.width/2;
      for(let i=0;i<rows.length-1;i++){
        const a=rows[i],b=rows[i+1],bridge=a.bridge||b.bridge;
        if(!spec.main&&Math.min(a.margin,b.margin)<half+2)continue;
        const f=[];
        const point=(p,s,h=0)=>[p.x+p.normal[0]*s,p.y+h,p.z+p.normal[1]*s];
        const band=(l,r,h,col,lod=0)=>f.push(face([point(a,l,h),point(a,r,h),point(b,r,h),point(b,l,h)],col,lod));
        band(-half-.55,half+.55,-.03,'#a5a99d');
        band(-half,half,0,spec.main?'#60696c':'#777e7b');
        band(-half+.16,-half+.23,.018,'#dedfd4',1);band(half-.23,half-.16,.018,'#dedfd4',1);
        if(spec.main&&Math.floor(a.distance/9)%2===0)band(-.055,.055,.022,'#e1e2d7',1);
        if(bridge){
          // Deck edge and underside, solid parapets on both sides.
          f.push(face([point(a,-half,-.85),point(a,half,-.85),point(b,half,-.85),point(b,-half,-.85)],'#a5aaa3'));
          for(const s of [-1,1]){
            f.push(face([point(a,s*half,-.85),point(b,s*half,-.85),point(b,s*half,.82),point(a,s*half,.82)],'#b9c3be'));
            band(s*(half-.25),s*half,.82,'#e0e1d8');
          }
          // Abutments are located outside the race corridor, never on a lane.
          if(i%5===0&&a.margin>half+3){
            for(const sign of [-1,1]){
              const x=a.x+a.normal[0]*sign*(half-.8),z=a.z+a.normal[1]*sign*(half-.8),y=height(x,z),h=a.y-.85;
              if(h-y<.5)continue;
              for(const [dx,dz,ex,ez] of [[-.6,-.6,.6,-.6],[.6,-.6,.6,.6],[.6,.6,-.6,.6],[-.6,.6,-.6,-.6]])
                f.push(face([[x+dx,y,z+dz],[x+ex,y,z+ez],[x+ex,h,z+ez],[x+dx,h,z+dz]],'#a4ada8'));
            }
          }
        }
        makeChunk(f,[(a.x+b.x)/2,(a.y+b.y)/2,(a.z+b.z)/2],Math.hypot(b.x-a.x,b.z-a.z)/2+half+4,bridge);
      }
      roads.push({...spec,rows});
    }
    for(const spec of venueRoads)stripRoad(spec);
    // Parking surfaces have travel aisles, line-marked spaces and a few
    // low-poly parked cars, with fixed positions rather than repeating props.
    for(const lot of lots){
      const {x,z,w,h,y}=lot,top=y+.14;
      for(let a=-w/2;a<w/2;a+=12)for(let b=-h/2;b<h/2;b+=12){
        const a1=Math.min(w/2,a+12),b1=Math.min(h/2,b+12);
        const f=[face([[x+a,top,z+b],[x+a1,top,z+b],[x+a1,top,z+b1],[x+a,top,z+b1]],'#858b86')];
        makeChunk(f,[x+(a+a1)/2,top,z+(b+b1)/2],10);
      }
      const parkingFaces=[];
      const flat=(a,b,c,d,col,dy=.024,lod=1)=>parkingFaces.push(face([[x+a,top+dy,z+b],[x+c,top+dy,z+b],[x+c,top+dy,z+d],[x+a,top+dy,z+d]],col,lod));
      for(let row=-h/2+3;row+5<h/2-2;row+=13){
        flat(-w/2+3,row,w/2-3,row+.10,'#deddd0');
        for(let a=-w/2+3;a+2.65<w/2-2;a+=2.65){
          flat(a,row,a+.09,row+5,'#deddd0');
          if(seeded(Math.round(a*13+row*19+x))<.12){
            const xx=x+a+1.32,zz=z+row+2.5,col=['#bac7c7','#526675','#e2dfd3','#58635c'][Math.floor(seeded(a*73+row)*4)];
            const p=(u,v,k)=>[xx+u,top+k,zz+v];
            const fs=[face([p(-.87,-2.05,.48),p(.87,-2.05,.48),p(.87,2.05,.48),p(-.87,2.05,.48)],col),
              face([p(-.87,-2.05,.12),p(.87,-2.05,.12),p(.87,-2.05,.48),p(-.87,-2.05,.48)],'#455158'),
              face([p(-.87,2.05,.12),p(.87,2.05,.12),p(.87,2.05,.48),p(-.87,2.05,.48)],col),
              face([p(-.87,-2.05,.12),p(-.87,2.05,.12),p(-.87,2.05,.48),p(-.87,-2.05,.48)],col),
              face([p(.87,-2.05,.12),p(.87,2.05,.12),p(.87,2.05,.48),p(.87,-2.05,.48)],col),
              face([p(-.64,-.88,1.18),p(.64,-.88,1.18),p(.64,.92,1.18),p(-.64,.92,1.18)],col),
              face([p(-.87,-1.45,.48),p(.87,-1.45,.48),p(.64,-.88,1.18),p(-.64,-.88,1.18)],'#4c646f'),
              face([p(-.87,1.48,.48),p(.87,1.48,.48),p(.64,.92,1.18),p(-.64,.92,1.18)],'#536b74'),
              face([p(-.87,-1.45,.48),p(-.87,1.48,.48),p(-.64,.92,1.18),p(-.64,-.88,1.18)],'#516772'),
              face([p(.87,-1.45,.48),p(.87,1.48,.48),p(.64,.92,1.18),p(.64,-.88,1.18)],'#516772')];
            makeChunk(fs,[xx,top+.65,zz],2.7,true);
          }
        }
      }
      makeChunk(parkingFaces,[x,top,z],Math.hypot(w,h)/2);
    }
    // Match the visible triangle mesh exactly, so plants neither float
    // above hills nor sink through them. Near the track the fine ribbon wins.
    function groundHeight(x,z){
      const i=Math.floor((x-x0)/spacing),j=Math.floor((z-z0)/spacing);
      if(i<0||j<0||i>=nx||j>=nz)return height(x,z);
      const u=(x-x0)/spacing-i,v=(z-z0)/spacing-j,k=j*(nx+1)+i;
      const a=vertices[k][1],b=vertices[k+1][1],c=vertices[k+nx+1][1],d=vertices[k+nx+2][1];
      const mesh=u+v<=1?a+(b-a)*u+(c-a)*v:d+(c-d)*(1-u)+(b-d)*(1-v);
      const n=nearest(x,z);
      return n.distance<=n.edge+9?trackGround(x,z,n):mesh;
    }
    // Whole-lap low-detail race ribbon, built once in world coordinates.
    // Nearby high-detail sections are excluded at draw time; the opposite
    // side of the circuit remains visible instead of disappearing.
    const distantRoad=[];
    const step=12;
    const roadPoint=(d,side)=>{const p=track.at(d);return [p.x+Math.cos(p.heading)*side,p.y+.015,p.z-Math.sin(p.heading)*side];};
    for(let d=0;d<track.length;d+=step){
      const next=Math.min(track.length,d+step),mid=track.at((d+next)/2),faces=[];
      const band=(l,r,nl,nr,col)=>faces.push(face([roadPoint(d,l),roadPoint(d,r),roadPoint(next,nr),roadPoint(next,nl)],col));
      const a=R.widthAt(track,d),b=R.widthAt(track,next);
      for(const side of [-1,1]){
        const u=renderEdge(track,d,side),v=renderEdge(track,next,side);
        band(side*u.road,side*u.asphalt,side*v.road,side*v.asphalt,'#777e78');
        if(u.gravel>u.asphalt||v.gravel>v.asphalt)band(side*u.asphalt,side*u.gravel,side*v.asphalt,side*v.gravel,'#b4a387');
        band(side*u.gravel,side*u.barrier,side*v.gravel,side*v.barrier,'#657c4d');
        if(u.kerb>.05||v.kerb>.05)band(side*u.road,side*(u.road+u.kerb),side*v.road,side*(v.road+v.kerb),Math.floor(d/step)%2?'#b84d42':'#e3ded1');
        band(side*(a-.23),side*(a-.17),side*(b-.23),side*(b-.17),'#e2dfd3');
      }
      // Asphalt must precede the inner white edge lines.
      const edges=faces.splice(0);band(-a,a,-b,b,'#555d62');faces.push(...edges);
      distantRoad.push({d,next,center:[mid.x,mid.y,mid.z],radius:Math.max(R.barrier(track,d,-1),R.barrier(track,d,1),R.barrier(track,next,-1),R.barrier(track,next,1))+step,faces});
    }
    // Cached projected footprints for broad architectural contact shadows.
    // These are soft daylight approximations, not a ray-traced light map.
    const buildingShadows=[];
    for(const building of buildings){
      if(building.kind==='paddock')continue;
      const a=building.footprint,dx=building.height*.55,dz=building.height*.40;
      const cloud=a.flatMap(([x,y,z])=>[[x,z],[x+dx,z+dz]]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
      const cross=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
      const hull=pts=>{const s=[];for(const p of pts){while(s.length>1&&cross(s.at(-2),s.at(-1),p)<=0)s.pop();s.push(p);}return s;};
      const shape=[...hull(cloud).slice(0,-1),...hull([...cloud].reverse()).slice(0,-1)];
      const points=shape.map(([x,z])=>[x,groundHeight(x,z)+.04,z]);
      const center=points[0].map((v,i)=>points.reduce((sum,p)=>sum+p[i],0)/points.length);
      buildingShadows.push({center,radius:Math.max(...points.map(p=>Math.hypot(p[0]-center[0],p[2]-center[2])))+2,faces:[face(points,'#34413b40')]});
    }
    const environment={height,groundHeight,nearest,terrain,terrainFar,roads,lots,ground,elevated,distantRoad,buildingShadows,spacing};
    environment.vegetation=gpVegetation(track,environment,buildings);
    gpEnvironmentCache.set(track,environment);
    return environment;
  }
  function gpRemoteSection(chunk,length,start,end){
    // Closed circuit: test all equivalent copies around the lap boundary.
    const lap=Math.floor(start/length);
    for(let i=lap-1;i<=lap+2;i++){
      if(chunk.next+i*length>start+1e-7&&chunk.d+i*length<end-1e-7)return false;
    }
    return true;
  }
  function gpTerrainCoarse(chunk,pose,quality=GP_QUALITY.high){
    return Math.hypot(chunk.center[0]-pose.x,chunk.center[2]-pose.z)-chunk.radius>quality.terrain;
  }
  function gpEnvironmentDraw(c,track,pose,layers,localStart,localEnd,quality){
    const env=gpEnvironment(track);
    if(!env)return;
    const sin=Math.sin(pose.yaw),cos=Math.cos(pose.yaw),f=pose.focal;
    const project=([x,y,z])=>{const dx=x-pose.x,dz=z-pose.z;return {x:cos*dx-sin*dz,y:pose.y-y,z:sin*dx+cos*dz};};
    const screen=p=>[W*.5+p.x*f/p.z,pose.horizon+p.y*f/p.z];
    // Shared terrain vertices are projected at most once per frame.
    const vertexCache=new Map();
    function projectTerrain(p){
      if(vertexCache.has(p))return vertexCache.get(p);
      const q=project(p);vertexCache.set(p,q);return q;
    }
    function collect(chunks,limit,filter=null,grouped=false,sort=true){
      const visible=[];
      for(const chunk of gpNearby(chunks,pose.x,pose.z,limit)){
        if(filter&&!filter(chunk))continue;
        const dx=chunk.center[0]-pose.x,dz=chunk.center[2]-pose.z;
        if(Math.abs(dx)>limit+chunk.radius||Math.abs(dz)>limit+chunk.radius)continue;
        const p=project(chunk.center),r=chunk.radius;
        if(p.z+r<PIX_NEAR||p.z-r>limit||Math.abs(p.x)-r>Math.max(1,p.z+r)*1.12)continue;
        const distance=Math.hypot(dx,dz),maxLod=distance<quality.archNear+12?2:distance<quality.archMid+30?1:0;
        const group=[];
        for(const face of gpFaces(chunk,maxLod)){
          const raw=face.points.map(chunks===env.terrain||chunks===env.terrainFar?projectTerrain:project),points=clipped(raw);
          if(points.length<3)continue;
          const xy=points.map(screen);
          if(xy.every(p=>p[0]<-70)||xy.every(p=>p[0]>W+70)||xy.every(p=>p[1]<-65)||xy.every(p=>p[1]>H+70))continue;
          const depth=points.reduce((s,p)=>s+p.z,0)/points.length;
          (grouped?group:visible).push({depth,xy,color:gpTone(face.color,depth,chunks===env.elevated?gpLight(face):1)});
        }
        // Keep coplanar markings over their own base surface, but let
        // each short world-space road chunk occlude more distant objects.
        if(grouped&&group.length)visible.push({depth:group[0].depth,kind:'remote-road',
          paint(){for(const face of group)poly(c,face.xy,face.color);}});
      }
      if(sort)visible.sort((a,b)=>b.depth-a.depth);return visible;
    }
    // Ground before the high-resolution race ribbon; bridge volume and
    // parked cars share the same sorted world layers as the architecture.
    const coarse=chunk=>gpTerrainCoarse(chunk,pose,quality);
    const terrainFaces=collect(env.terrain,680,chunk=>!chunk.coarse||!coarse(chunk.coarse),false,false);
    terrainFaces.push(...collect(env.terrainFar,680,coarse,false,false));
    terrainFaces.sort((a,b)=>b.depth-a.depth);
    for(const item of terrainFaces)poly(c,item.xy,item.color);
    for(const item of collect(env.ground,520))poly(c,item.xy,item.color);
    for(const item of collect(env.buildingShadows,quality.buildingShadows))poly(c,item.xy,item.color);
    layers.push(...collect(env.distantRoad,530,chunk=>gpRemoteSection(chunk,track.length,localStart,localEnd),true));
    for(const item of collect(env.elevated,440))layers.push({...item,kind:'elevated'});
    queueGPVegetation(c,env,pose,layers,quality);
  }

  // Individually positioned circuit furniture. Chainages use the GAME
  // centreline and are reference-inspired, not a real-world driving guide.
  const GP_BRAKE_ZONES=[{d:642,side:-1,offsets:[200,150,100,50]},
    {d:804,side:1,offsets:[100,50]},{d:1095,side:1,offsets:[100,50]},
    {d:1684,side:1,offsets:[150,100,50]},{d:1879,side:-1,offsets:[100,50]},
    {d:2476,side:-1,offsets:[200,150,100,50]},{d:2860,side:1,offsets:[100,50]},
    {d:3437,side:1,offsets:[150,100,50]},{d:3635,side:-1,offsets:[100,50]},
    {d:4065,side:-1,offsets:[100,50]},{d:4525,side:1,offsets:[200,150,100,50]},
    {d:4888,side:-1,offsets:[150,100,50]}];
  const GP_POSTS=[[385,-1],[734,-1],[965,1],[1285,-1],[1510,1],[1915,1],
    [2180,-1],[2535,-1],[2730,1],[3045,1],[3290,-1],[3495,1],[3825,-1],[4190,-1],[4650,-1],[4980,1]];
  const GP_TYRE_ZONES=[[581,720,-1],[780,875,1],[1020,1150,1],[1190,1270,-1],
    [1620,1760,1],[1810,1930,-1],[2390,2575,-1],[2805,2920,1],[3385,3485,1],
    [3580,3730,-1],[4465,4535,1],[4550,4630,-1],[4800,4940,-1]];
  const gpFurnitureCache=new WeakMap();
  function gpStartSignal(countdown,elapsed){
    return countdown>0?'red':elapsed<5?'green':'off';
  }
  function gpFurniture(track){
    if(!track.geoReference||track.drag||track.nordschleifeDevelopment)return null;
    if(gpFurnitureCache.has(track))return gpFurnitureCache.get(track);
    const env=gpEnvironment(track),objects=[];
    const brakeZones=track.fictionalGP?track.cornerMarkers.map(({d})=>({d,side:track.at(d).k>0?-1:1,offsets:[150,100,50]})):GP_BRAKE_ZONES;
    const posts=track.fictionalGP?track.cornerMarkers.map(({d},i)=>[d+75,i%2?1:-1]):GP_POSTS;
    const tyreZones=track.fictionalGP?track.runoffZones.filter(z=>z[4]>2).map(([a,b,s])=>[a+15,b-15,s]):GP_TYRE_ZONES;
    const wrap=d=>((d%track.length)+track.length)%track.length;
    const point=(d,side,h=0)=>{const p=track.at(d);return [p.x+Math.cos(p.heading)*side,p.y+h,p.z-Math.sin(p.heading)*side];};
    function siteClear(x,z,r){
      return env.vegetation.clearance(x,z)>r&&
        !env.vegetation.trees.some(t=>(t.x-x)**2+(t.z-z)**2<(t.r+r+.4)**2)&&
        !env.vegetation.shrubs.some(t=>(t.x-x)**2+(t.z-z)**2<(t.r+r)**2);
    }
    function make(kind,id,d,side,radius,height,build,extra={}){
      const center=point(d,side),base=center[1],p=track.at(d),sin=Math.sin(p.heading),cos=Math.cos(p.heading),faces=[],labels=[],signals=[];
      const world=(u,v,h)=>[center[0]+u*sin+v*cos,base+h,center[2]+u*cos-v*sin];
      const face=(pts,color,lod=0)=>faces.push({points:pts.map(p=>world(...p)),color,lod});
      const box=(u0,u1,v0,v1,y0,y1,colors,lod=0)=>{
        const [top,front,side=front]=colors;
        face([[u0,v0,y1],[u1,v0,y1],[u1,v1,y1],[u0,v1,y1]],top,lod);
        face([[u0,v0,y0],[u0,v1,y0],[u0,v1,y1],[u0,v0,y1]],front,lod);
        face([[u1,v0,y0],[u1,v1,y0],[u1,v1,y1],[u1,v0,y1]],side,lod);
        face([[u0,v0,y0],[u1,v0,y0],[u1,v0,y1],[u0,v0,y1]],side,lod);
        face([[u0,v1,y0],[u1,v1,y0],[u1,v1,y1],[u0,v1,y1]],side,lod);
      };
      const label=(u,v,h,text,size,color)=>labels.push({point:world(u,v,h),text:String(text),size,color});
      const signal=(u,v,h,r,kind)=>signals.push({point:world(u,v,h),r,kind});
      build({world,face,box,label,signal});
      const obj={kind,id,d:wrap(d),side,radius,height,center:[center[0],base+height*.48,center[2]],faces,labels,signals,...extra};
      objects.push(obj);return obj;
    }
    // A reference-inspired cable-stayed gantry. The game places the signal
    // bridge ahead of the spawn grid so it remains visible from the first row.
    const d=24,left=-R.barrier(track,d,-1)-1.0,right=renderEdge(track,d,1).pitOuter+1.15;
    make('gantry','start-gantry',d,0,Math.max(-left,right)+5,15,({face,box,label,signal})=>{
      const steel='#64767e',light='#b8c2c2';
      for(const v of [left,right]){
        box(-.48,.48,v-.48,v+.48,-1.2,.65,['#a7afaa','#838e8d']);
        box(-.19,.19,v-.21,v+.21,.65,13.7,[light,steel]);
        box(-.3,.3,v-.31,v+.31,13.65,13.92,['#b6c1be','#7c8b8b']);
        for(let j=1;j<=4;j++){
          const end=v+(v===left?1:-1)*j*(right-left)/9;
          for(const u of [-.68,.68]){
            face([[u-.04,v,13.66],[u+.04,v,13.66],[u+.05,end,6.82],[u-.05,end,6.82]],'#a1afb1');
          }
        }
      }
      box(-.72,.72,left-.8,right+.8,6.02,6.84,['#d9dfdc','#e3e5df','#80949b']);
      box(-.77,.77,left-.8,right+.8,5.86,6.03,['#63767e','#3b505a']);
      for(const v of [left+1.3,right-4.1])box(-.75,-.73,v,v+2.7,6.09,6.77,['#426e88','#426e88']);
      label(-.77,0,6.45,track.name.toUpperCase(),.43,'#253841');
      // Four vertical signal housings with three race-controlled lamps.
      for(let j=0;j<4;j++){
        const v=(j-1.5)*.49;
        box(-.35,.20,v-.20,v+.20,5.05,5.84,['#333d42','#263137','#39464b']);
        signal(-.37,v,5.61,.14,j<3?'red':'dark');
        signal(-.37,v,5.27,.14,j<3?'green':'dark');
      }
    },{span:[left,right],clearance:5.05});
    // Pit exit signal is scenery-only; pit lane remains non-playable.
    for(const [id,d,side] of [['pit-entry',track.pit.start+27,1],['pit-exit',track.pit.end-20,1]]){
      const e=renderEdge(track,d,side),v=(e.pitOuter??e.barrier)+.35;
      make('pit-signal',id,d,v,.45,2.4,({box,signal,label})=>{
        box(-.055,.055,-.055,.055,-.25,2.3,['#a6b0ae','#7b8d8e']);
        box(-.12,.12,-.17,.17,1.73,2.28,['#29373d','#2a363a']);
        signal(-.13,0,2.12,.105,'dark');signal(-.13,0,1.88,.105,'pit');
        label(-.135,0,1.43,'PIT',.25,'#edece1');
      });
    }
    for(const zone of brakeZones)for(const number of zone.offsets){
      const d=wrap(zone.d-number),e=renderEdge(track,d,zone.side);
      // Distance boards attach to the fence behind the racing collision edge.
      const v=zone.side*(Math.max(e.barrier,e.pitOuter||0)+.7);
      make('board','board-'+zone.d+'-'+number,d,v,.78,2.35,({box,label})=>{
        for(const offset of [-.33,.33])box(-.045,.045,offset-.035,offset+.035,-.2,1.95,['#a3afad','#74817f']);
        box(-.09,.09,-.52,.52,1.23,1.93,['#e7e8df','#f2f1e7','#bec5be']);
        label(-.095,0,1.58,number,.47,'#263236');
      },{number,corner:zone.d});
    }
    // Marshal huts are deliberately smaller than grandstands and are moved
    // outside the corridor until their complete footprint is clear.
    for(let i=0;i<posts.length;i++){
      const [d,side]=posts[i],e=renderEdge(track,d,side);
      let offset=Math.max(e.barrier,e.pitOuter||0)+5.5;
      for(let attempt=0;attempt<7;attempt++,offset+=2.8){
        const p=point(d,offset*side);
        if(!siteClear(p[0],p[2],2.65))continue;
        make('marshal','marshal-'+(i+1),d,offset*side,2.65,3.8,({box,face,label})=>{
          box(-1.35,1.35,-1.05,1.05,-1.4,.48,['#b0b4a9','#8d978b']);
          box(-1.28,1.28,-1,1,.48,2.7,['#dde0d6','#b7c1bc','#9baaa9']);
          for(const u of [-1.29,1.29])face([[u,-.85,1.45],[u,.85,1.45],[u,.85,2.32],[u,-.85,2.32]],'#5a7680');
          for(const v of [-1.01,1.01])face([[-1.10,v,1.43],[1.10,v,1.43],[1.10,v,2.32],[-1.10,v,2.32]],'#59747d');
          box(-1.47,1.47,-1.2,1.2,2.72,2.94,['#dce1d7','#9eaead']);
          label(-1.30,0,1.05,'MP '+(i+1),.29,'#25363a');
          box(-.09,.09,-.94,-.77,2.94,3.6,['#9eaeab','#899998']);
        },{clearSite:true});
        break;
      }
    }
    // Tyre stacks follow the actual outer collision boundary. Short modules
    // avoid a monolithic curved billboard; their visible inner face begins
    // outside the drivable corridor. Existing guardrails remain behind them.
    for(const [from,to,side] of tyreZones)for(let d=from;d<to;d+=4.5){
      const e=renderEdge(track,d,side);
      if(e.pit>.05||e.gravel-e.asphalt<2.2)continue;
      const v=side*(e.barrier+1.02);
      make('tyres','tyres-'+d+'-'+side,d,v,2.6,1.18,({face,box})=>{
        const color=Math.floor((d-from)/13.5)%4===0?'#d9ddd3':'#3e4748';
        // Rounded eight-sided tyre rings; far LOD uses a continuous block.
        box(-2.18,2.18,-.56,.56,-.1,1.12,[color,color,'#394345']);
        for(let j=0;j<6;j++){
          const u=-1.85+j*.74;
          for(let row=0;row<3;row++){
            const h=.08+row*.36,rr=.36;
            for(let k=0;k<8;k++){
              const a=k*Math.PI/4,b=(k+1)*Math.PI/4;
              face([[u+rr*Math.cos(a),rr*Math.sin(a),h],[u+rr*Math.cos(b),rr*Math.sin(b),h],[u+rr*Math.cos(b),rr*Math.sin(b),h+.31],[u+rr*Math.cos(a),rr*Math.sin(a),h+.31]],k%3?color:'#626c6b',1);
            }
          }
        }
      });
    }
    // Local neutral advertising boards and numbered sector identifiers.
    const panels=track.fictionalGP?[[295,-1,track.name.toUpperCase()],...track.cornerMarkers.filter((_,i)=>i%3===1).map(({d},i)=>[d+45,i%2?1:-1,'GARAGE REPUBLIC'])]:[[295,-1,'GRAND PRIX'],[518,-1,'EIFEL'],[1380,-1,'GARAGE REPUBLIC'],[2190,-1,'MÜLLENBACH'],[2605,-1,'EIFEL'],[3220,1,'GRAND PRIX'],[3820,-1,'NÜRBURGRING'],[4380,-1,'GARAGE REPUBLIC'],[4730,-1,'GP CIRCUIT']];
    for(const [d,side,text] of panels){
      const e=renderEdge(track,d,side),v=side*(Math.max(e.barrier,e.pitOuter||0)+2.2);
      make('panel','panel-'+d,d,v,3,2.05,({box,label})=>{
        for(const v of [-1.22,1.22])box(-.075,.075,v-.075,v+.075,-.3,.7,['#9ba9a6','#758681']);
        box(-.11,.11,-1.63,1.63,.65,1.97,['#d9dfdc','#f0f0e5','#aebbb8']);
        box(-.12,-.115,-1.62,1.62,.65,.87,['#487785','#487785']);
        label(-.13,0,1.43,text,.22,'#32464b');
      });
    }
    // Light masts and fixed safety signals along the pit straight only.
    for(let d=54;d<460;d+=48){
      const e=renderEdge(track,d,-1),v=-(e.barrier+2.5);
      make('light','light-'+d,d,v,2.0,9.3,({box,face})=>{
        box(-.12,.12,-.12,.12,-.5,8.75,['#b2bdbb','#7c8e90']);
        box(-.09,.09,-.12,1.33,8.61,8.80,['#c0cbc7','#8f9e9e']);
        box(-.32,.32,1.05,1.55,8.43,8.64,['#bdc9c4','#d9dfd4','#a2b3b0']);
      });
    }
    const result={objects,brakeZones,tyreZones};
    gpFurnitureCache.set(track,result);return result;
  }
  function queueGPFurniture(c,race,pose,layers,quality){
    const F=gpFurniture(race.track);if(!F)return;
    const sin=Math.sin(pose.yaw),cos=Math.cos(pose.yaw),f=pose.focal;
    const project=([x,y,z])=>{const dx=x-pose.x,dz=z-pose.z;return {x:cos*dx-sin*dz,y:pose.y-y,z:sin*dx+cos*dz};};
    const screen=p=>[W*.5+p.x*f/p.z,pose.horizon+p.y*f/p.z];
    const state=gpStartSignal(race.countdown,race.elapsed);
    for(const obj of F.objects){
      const p=project(obj.center),r=obj.radius;
      if(p.z+r<PIX_NEAR||p.z-r>340||Math.abs(p.x)-r>Math.max(1,p.z+r)*1.12)continue;
      const detail=p.z<quality.detail?1:0;
      for(const face of gpFaces(obj,detail)){
        const raw=face.points.map(project),cl=clipped(raw);if(cl.length<3)continue;
        const xy=cl.map(screen);
        if(xy.every(p=>p[0]<-70)||xy.every(p=>p[0]>W+70)||xy.every(p=>p[1]<-65)||xy.every(p=>p[1]>H+70))continue;
        const depth=cl.reduce((s,p)=>s+p.z,0)/cl.length;
        layers.push({depth,kind:'furniture',xy,color:gpTone(face.color,depth,gpLight(face))});
      }
        for(const l of obj.labels){
          const q=project(l.point);if(q.z<PIX_NEAR||q.z>150)continue;
          const [x,y]=screen(q),size=l.size*f/q.z;
          if(size>=4)layers.push({depth:q.z-.025,kind:'furniture',paint:()=>lettering(c,l.text,x,y+size*.32,M.clamp(size,4,50),gpTone(l.color,q.z),850,'center')});
        }
        for(const l of obj.signals){
          const q=project(l.point);if(q.z<PIX_NEAR)continue;
          const [x,y]=screen(q),size=l.r*f/q.z,active=l.kind===state;
          if(x<-size||x>W+size||y<-size||y>H+size)continue;
          const col=active?(l.kind==='red'?'#ff3e30':'#43f19b'):l.kind==='pit'?'#5ea977':'#202b2f';
          layers.push({depth:q.z-.025,kind:'furniture',paint(){
            ellipse(c,x,y,Math.max(.7,size),Math.max(.7,size),col);
            if(active&&size>2)ellipse(c,x,y,size*1.6,size*1.6,radial(c,x,y,size*1.6,col+'88',col+'00'));
          }});
        }
    }
  }
  function gpGrid(c,track,project,d,from=-Infinity,to=Infinity){
    const draw=(at,a,b,u,v,col)=>{
      const start=Math.max(at+u,from),end=Math.min(at+v,to);
      if(end>start)variableStrip(c,project(start),project(end),a,b,a,b,col);
    };
    const base=Math.round(d/track.length)*track.length;
    if(Math.abs(d-base)>240||to<base-204||from>base+.55)return;
    // White timing stripe and staggered, open-ended starting boxes.
    const w=R.widthAt(track,base);
    for(let i=0;i<20;i++){const a=-w+i*w/10,b=a+w/10;draw(base,a,b,-.55,0,i%2?'#31383b':'#e8e7dd');draw(base,a,b,0,.55,i%2?'#e8e7dd':'#31383b');}
    for(let i=0;i<20;i++){
      const at=base-i*10,s=i%2?1:-1,x=s*1.9;
      if(project(at).z<PIX_NEAR||project(at).z>200)continue;
      draw(at,x-1.18,x+1.18,-3.9,-3.76,'#e1e4dc');
      draw(at,x-1.18,x-1.07,-3.76,.18,'#e1e4dc');
      draw(at,x+1.07,x+1.18,-3.76,.18,'#e1e4dc');
      draw(at,x-.45,x+.45,.22,.33,'#d7c66c');
    }
  }

  // All GP road surfaces and solid scenery use a shared far-to-near
  // painter pass. Depth is measured AFTER near-plane clipping, not by
  // chainage or by the centre of an object that may be behind the camera.
  function gpSurfaceDepth(p,q,a,b,na,nb){
    const points=clipped([xyz(p,a),xyz(p,b),xyz(q,nb),xyz(q,na)]);
    return points.length>=3?points.reduce((s,v)=>s+v.z,0)/points.length:null;
  }
  // A vehicle is a volume, not a point on the asphalt. Sort its complete
  // sprite using the camera-facing footprint plus half a road cell so
  // the next adjacent asphalt/margin strip cannot cover its wheels.
  // Truly nearer scenery still occludes the car normally.
  function gpCarLayerDepth(depth,size,relativeHeading){
    const extent=.5*(size[1]*Math.abs(Math.cos(relativeHeading))+size[0]*Math.abs(Math.sin(relativeHeading)));
    return Math.max(PIX_NEAR,depth-extent-1.6);
  }
  function gpPaintLayers(c,layers,audit){
    const priority=l=>l.kind==='road'||l.kind==='remote-road'||l.kind==='margin'?0:1;
    layers.sort((a,b)=>b.depth-a.depth||priority(a)-priority(b));
    let previous=Infinity;
    for(const layer of layers){
      if(audit){
        const kind=layer.kind||'object';
        audit.counts[kind]=(audit.counts[kind]||0)+1;
        if(!Number.isFinite(layer.depth)||layer.depth>previous)audit.invalid++;
        previous=layer.depth;
      }
      if(layer.paint)layer.paint();else poly(c,layer.xy,layer.color);
    }
  }
  // Solve the whole route once, in world metres. Smooth curvature first
  // (GPS vertices can have alternating signs), then minimise bending energy
  // within the road corridor. Outside/apex/outside is a soft target.
  const racingLines=new WeakMap();
  function racingLinePlan(track){
    if(racingLines.has(track))return racingLines.get(track);
    const closed=Boolean(track.circuit),count=Math.max(2,Math.ceil(track.length/10)),step=track.length/count,n=closed?count:count+1;
    const index=i=>closed?(i%n+n)%n:M.clamp(i,0,n-1);
    const points=Array.from({length:n},(_,i)=>track.at(i*step));
    const bounds=points.map((_,i)=>Math.min(R.widthAt(track,i*step)*.58,R.widthAt(track,i*step)-1.4));
    const smooth=(values,sigma)=>values.map((_,i)=>{
      let sum=0,weight=0;const radius=Math.ceil(sigma*3/step);
      for(let j=-radius;j<=radius;j++){const w=Math.exp(-.5*(j*step/sigma)**2);sum+=values[index(i+j)]*w;weight+=w;}
      return sum/weight;
    });
    const k=points.map(p=>p.k),local=smooth(k,16),wide=smooth(k,48);
    const target=points.map((_,i)=>bounds[i]*Math.tanh(190*(local[i]-.90*wide[i]))*.92);
    const normal=points.map(p=>[Math.cos(p.heading),-Math.sin(p.heading)]);
    const x=target.slice(),world=i=>[points[i].x+normal[i][0]*x[i],points[i].z+normal[i][1]*x[i]];
    // Coordinate descent on squared world second differences; the soft
    // target prevents exaggerated crossings on long straights.
    const anchor=.055;
    for(let pass=0;pass<150;pass++){
      for(let k=0;k<n;k++){
        const i=pass%2?n-1-k:k;
        if(!closed&&(i===0||i===n-1)){x[i]=0;continue;}
        let gradient=anchor*(x[i]-target[i]),hessian=anchor;
        for(let j=-1;j<=1;j++){
          const center=index(i+j);
          if(!closed&&(center===0||center===n-1))continue;
          const a=world(index(center-1)),b=world(center),c=world(index(center+1)),coef=j===0?-2:1;
          gradient+=coef*((a[0]-2*b[0]+c[0])*normal[i][0]+(a[1]-2*b[1]+c[1])*normal[i][1]);
          hessian+=coef*coef;
        }
        x[i]=M.clamp(x[i]-gradient/hessian,-bounds[i],bounds[i]);
      }
    }
    const offset=smooth(x,11).map((v,i)=>M.clamp(v,-bounds[i],bounds[i]));
    if(!closed){offset[0]=0;offset[n-1]=0;}
    // Shape-preserving Hermite spline: continuous tangent and no overshoot
    // at extrema. Periodic at start/finish on closed circuits.
    const slopes=offset.map((v,i)=>{
      const a=v-offset[index(i-1)],b=offset[index(i+1)]-v;
      return a*b>0?2*a*b/(a+b):0;
    });
    function at(d){
      const u=(closed?((d%track.length)+track.length)%track.length:M.clamp(d,0,track.length))/step;
      const i=Math.min(Math.floor(u),count-1),j=index(i+1),t=u-i,t2=t*t,t3=t2*t;
      const v=(2*t3-3*t2+1)*offset[i]+(t3-2*t2+t)*slopes[i]+(-2*t3+3*t2)*offset[j]+(t3-t2)*slopes[j];
      return M.clamp(v,-R.widthAt(track,d)*.58,R.widthAt(track,d)*.58);
    }
    const plan={at,step,offset};racingLines.set(track,plan);return plan;
  }
  function racingLineOffset(track,d){return racingLinePlan(track).at(d);}
  // Backward braking envelope. Uses the same brake force, tyre grip,
  // aero, mass, rolling drag and GP gradient as the game's driving model.
  // Cache by track and tuned stats; the curve is independent of frame rate.
  const brakingPlans=new WeakMap();
  function racingBrakingPlan(track,s){
    let cache=brakingPlans.get(track);
    if(!cache){cache=new WeakMap();brakingPlans.set(track,cache);}
    if(cache.has(s))return cache.get(s);
    const closed=Boolean(track.circuit),count=Math.ceil(track.length/3),step=track.length/count;
    const surface=track.scene===2?.80*s.physics.gravel:1;
    const nodes=Array.from({length:count+1},(_,i)=>{
      const d=i*step;
      const k=Math.max(...[-step/2,0,step/2].map(j=>Math.abs(track.at(d+j).k)));
      const slope=track.geoReference?M.clamp(track.gradeAt?track.gradeAt(d):(track.at(d+4).y-track.at(d-4).y)/8,-.12,.12):0;
      return {k,slope,limit:R.apexSpeed(s,k,surface)};
    });
    const v=nodes.map(p=>p.limit);
    function sweep(){
      for(let i=count-1;i>=0;i--){
        const node=nodes[i],exit=v[i+1];
        // Integrate braking work over this short cell. The apex limit
        // already includes grip reserve; don't add a second broad margin.
        let entry=exit;
        for(let j=0;j<4;j++){
          const decel=R.brakingDeceleration(s,(entry+exit)*.5,surface,node.slope,node.k);
          entry=Math.min(node.limit,Math.sqrt(exit*exit+2*decel*step));
        }
        v[i]=Math.min(v[i],entry);
      }
    }
    sweep();
    if(closed){v[count]=Math.min(v[count],v[0]);sweep();v[count]=v[0];}
    function at(d){
      const offset=closed?((d%track.length)+track.length)%track.length:M.clamp(d,0,track.length);
      const n=offset/step,i=Math.min(count-1,Math.floor(n)),f=n-i;
      return Math.sqrt(v[i]*v[i]*(1-f)+v[i+1]*v[i+1]*f);
    }
    const plan={at};cache.set(s,plan);return plan;
  }
  function racingLineSpeed(track,car,d){
    if(track.drag)return car.stats.speed;
    // A small input-response allowance, not a fixed extra braking zone.
    const plan=racingBrakingPlan(track,car.stats);
    return Math.min(plan.at(d),plan.at(d+car.v*.02));
  }
  function racingLineColor(speed,allowed,top=Infinity){
    if(allowed>=top-.05)return '#42ce83';
    const ratio=speed/Math.max(1,allowed);
    return ratio<.90?'#42ce83':ratio<.95?'#e1cf45':ratio<1?'#f2913f':'#e94b4c';
  }
  // Ground-painted chevrons. Clip each arrow against the exact road cell
  // so another cell cannot paint over a piece of it; no screen-space icons.
  function racingArrowPolygon(center,d,next){
    let shape=[[center-2.25,-.49],[center-.65,0],[center-2.25,.49],[center-.75,.49],[center+1.9,0],[center-.75,-.49]];
    for(const [edge,sign] of [[d,1],[next,-1]]){
      const output=[];
      for(let i=0;i<shape.length;i++){
        const a=shape[i],b=shape[(i+1)%shape.length],inside=(a[0]-edge)*sign>=0,other=(b[0]-edge)*sign>=0;
        if(inside)output.push(a);
        if(inside!==other){const f=(edge-a[0])/(b[0]-a[0]);output.push([edge,a[1]+(b[1]-a[1])*f]);}
      }
      shape=output;
    }
    return shape;
  }
  function paintRacingLine(c,track,car,p,q,d,next){
    if(track.drag||next<car.d-8||d>car.d+215||next<0||d>=track.length)return;
    const a=racingLineOffset(track,d),b=racingLineOffset(track,next);
    const color=racingLineColor(car.v,racingLineSpeed(track,car,(d+next)*.5),car.stats.speed);
    variableStrip(c,p,q,a-.10,a+.10,b-.10,b+.10,color+'75');
    for(let center=Math.ceil((d-1.9)/7)*7;center<=next+2.25;center+=7){
      if(center<2.25||center>track.length-2.25)continue;
      const polygon=racingArrowPolygon(center,d,next);
      if(polygon.length<3)continue;
      const world=polygon.map(([station,lateral])=>{
        const t=(station-d)/(next-d),side=a+(b-a)*t+lateral;
        const u=xyz(p,side),v=xyz(q,side);
        return {x:u.x+(v.x-u.x)*t,y:u.y+(v.y-u.y)*t,z:u.z+(v.z-u.z)*t};
      });
      const screen=clipped(world).map(v=>[W*.5+v.x*p.focal/v.z,p.h+v.y*p.focal/v.z]);
      // Sample half an arrow interval ahead so the discrete markers
      // don't hide the continuous braking boundary until the next arrow.
      if(screen.length>=3)poly(c,screen,racingLineColor(car.v,racingLineSpeed(track,car,center+3.5),car.stats.speed));
    }
  }
  // Project the mesh in the SAME world camera as the road, not a second
  // look-at camera. Correct the perspective relative to the projected origin.
  function raceCarProjection(p,heading,yaw,grade,carYaw){
    const angle=yaw-heading,co=Math.cos(angle),si=Math.sin(angle);
    const forward=[si,0,-co],horizontal=[co,0,si];
    return {depth:p.z,right:horizontal.map((v,i)=>v-p.dx/p.z*forward[i]),
      up:forward.map((v,i)=>(i===1?1:0)+p.dy/p.z*v),forward,
      slope:[-grade*Math.sin(carYaw),-grade*Math.cos(carYaw)]};
  }
  function carGroundDepth(depth,driver,layers){
    const size=M.MODELS[driver.profile.model].size,reach=Math.hypot(size[0],size[1])*.5+3;
    for(const layer of layers){
      if((layer.kind==='road'||layer.kind==='margin')&&Number.isFinite(layer.from)&&
        layer.from<=driver.d+reach&&layer.to>=driver.d-reach)depth=Math.min(depth,layer.depth-.015);
    }
    return Math.max(PIX_NEAR-.04,depth);
  }
  function gpQueueLocalRoad(c,track,project,section,car,quality,layers,showLine){
    const {dist,next,near:p,far:q}=section,w=p.trackWidth,nw=q.trackWidth;
    const l=track.nordschleifeDevelopment?track.widthAt(dist,-1):w,r=track.nordschleifeDevelopment?track.widthAt(dist,1):w,nl=track.nordschleifeDevelopment?track.widthAt(next,-1):nw,nr=track.nordschleifeDevelopment?track.widthAt(next,1):nw;
    // The full footprint can intersect the near plane while its centre is
    // already behind the camera. Never discard such visible corner pieces.
    for(const side of [-1,1]){
      const e=renderEdge(track,dist,side),n=renderEdge(track,next,side);
      const extra=track.nordschleifeDevelopment?0:9;
      const depth=gpSurfaceDepth(p,q,side*e.road,side*Math.max(e.barrier+extra,e.pitOuter||0),side*n.road,side*Math.max(n.barrier+extra,n.pitOuter||0));
      if(depth!==null)layers.push({depth,kind:'margin',from:dist,to:next,paint:()=>gpMargins(c,track,p,q,dist,next,[side])});
    }
    const depth=gpSurfaceDepth(p,q,-l,r,-nl,nr);
    if(depth===null)return;
    const points=clipped([xyz(p,-l),xyz(p,r),xyz(q,nr),xyz(q,-nl)]).map(v=>[W*.5+v.x*p.focal/v.z,p.h+v.y*p.focal/v.z]);
    if(points.length<3||points.every(v=>v[0]<-70)||points.every(v=>v[0]>W+70)||points.every(v=>v[1]<-65)||points.every(v=>v[1]>H+70))return;
    layers.push({depth,kind:'road',from:dist,to:next,paint(){
      poly(c,points,gpTone('#555b5d',depth,.98+seeded(Math.floor(dist/36))*.04));
      const edge=gpTone(skins[track.scene].line,depth);
      variableStrip(c,p,q,-l+.17,-l+.23,-nl+.17,-nl+.23,edge);
      variableStrip(c,p,q,r-.23,r-.17,nr-.23,nr-.17,edge);
      const mask=new Path2D();mask.moveTo(...points[0]);points.slice(1).forEach(v=>mask.lineTo(...v));mask.closePath();
      c.save();c.clip(mask);
      if(depth<178){
        const count=depth<85?quality.speckle:Math.min(2,quality.speckle);
        for(let j=0;j<count;j++){
          const rand=seeded(Math.floor(dist)*17+j),lane=(rand-.5)*w*1.87;
          const v=project(dist+(next-dist)*D.hash(j,Math.floor(dist),5),lane);
          if(v.z<1.6||v.x<-30||v.x>W+30||v.y<-30||v.y>H+30)continue;
          rect(c,v.x,v.y,Math.min(13,v.s*(.022+rand*.18)),.6+rand*1.25,'#2230396b');
        }
        const corner=Math.abs(track.at(dist+9).k);
        if(corner>.0017)for(const lane of [-2.1,2.63])
          quad(c,p,q,lane-.108,lane+.109,corner>.006?'#18242956':'#24303630');
      }
      gpGrid(c,track,project,car.d,dist,next);
      if(showLine)paintRacingLine(c,track,car,p,q,dist,next);
      c.restore();
    }});
  }
  // A continuous terrain ribbon underneath the old road renderer. Wide
  // world-space shoulders join the road elevation, then fall gently into
  // broad terrain rather than ending at the narrow decorative verge.
  function legacyTerrain(c,track,project,sections,ground,theme){
    const palette=theme==='desert'?['#b28c63','#b68e64','#ac855e']:theme==='coast'?['#6e8058','#64764e','#557b82']:theme==='port'||theme==='city'?['#626b69','#5e6868','#566264']:[ground[0],ground[1],ground[0]];
    const cells=[],offsets=[0,5,14,32,70,150,290],drops=offsets.map(s=>.035+Math.min(5.5,s*.06));
    const crossSections=new Map();
    function vertices(d,point){
      if(crossSections.has(d))return crossSections.get(d);
      const w=R.widthAt(track,d),rows=[-1,1].map(side=>offsets.map((span,j)=>{const v=xyz(point,side*(w+span));v.y+=drops[j];return v;}));
      crossSections.set(d,rows);return rows;
    }
    for(const {dist,next,near:p,far:q} of sections){
      const a=vertices(dist,p),b=vertices(next,q);
      for(const side of [-1,1]){
        const u=a[(side+1)/2],v=b[(side+1)/2];
        for(let j=0;j<offsets.length-1;j++){
          const clippedFace=clipped([u[j],u[j+1],v[j+1],v[j]]);
          if(clippedFace.length<3)continue;
          const depth=clippedFace.reduce((sum,v)=>sum+v.z,0)/clippedFace.length;
          const xy=clippedFace.map(v=>[W*.5+v.x*p.focal/v.z,p.h+v.y*p.focal/v.z]);
          if(xy.every(v=>v[0]<-70)||xy.every(v=>v[0]>W+70)||xy.every(v=>v[1]<-60)||xy.every(v=>v[1]>H+70))continue;
          const color=theme==='coast'&&side>0&&j>=2?palette[2]:palette[(Math.floor(dist/35)+j)%2];
          cells.push({depth,xy,color});
        }
      }
      // A solid foundation directly under the road spans the complete width.
      const points=clipped([xyz(p,-R.widthAt(track,dist)),xyz(p,R.widthAt(track,dist)),xyz(q,R.widthAt(track,next)),xyz(q,-R.widthAt(track,next))].map(v=>({...v,y:v.y+.08})));
      if(points.length>=3)cells.push({depth:points.reduce((s,v)=>s+v.z,0)/points.length,xy:points.map(v=>[W*.5+v.x*p.focal/v.z,p.h+v.y*p.focal/v.z]),color:palette[0]});
    }
    cells.sort((a,b)=>b.depth-a.depth);
    for(const cell of cells)poly(c,cell.xy,cell.color);
    return cells.length;
  }
  function road(c,race,seat,view,options={}){
    const track=race.track,car=race.cars[seat], skin=skins[track.scene];
    const quality=gpQuality(options.poster?'high':options.quality);
    const dt=options.dt??1/60,reducedMotion=options.reducedMotion;
    const {project,horizon,yaw,pose}=space(race,car,view,options.rig,dt,reducedMotion);
    const motion=race.cars.map(driver=>motionOf(driver,options.motion,dt));
    const chase=view==='chase',showLine=!options.poster&&options.racingLine!==false&&!track.drag;
    const ground=S.ground(race), roadPath=new Path2D(), layers=[];
    const theme=track.theme||'drag';
    c.save();
    const hit=options.poster||reducedMotion?0:car.hit;
    const bump=0; // No artificial high-frequency road shake.
    c.translate(W*.5+Math.sin(race.elapsed*20)*hit*2.5,H*.5+Math.sin(car.d*1.9)*bump*.85);
    c.rotate(pose.roll+Math.sin(race.elapsed*18)*hit*.011);
    c.scale(1.045,1.045);
    c.translate(-W*.5,-H*.5);
    rect(c,-60,-45,W+120,H+90,gradient(c,0,horizon-20,0,H+60,[[0,skin.fog],[.22,ground[0]],[1,ground[1]]]));
    S.skyOverlay(c,track.scene,horizon,yaw);
    if(track.geoReference&&!track.drag&&!track.fictionalGP&&!track.nordschleifeDevelopment)S.gpHorizon(c,pose);else S.ridge(c,track.scene,horizon,yaw);
    if(!track.geoReference)S.horizonTheme(c,theme,horizon,yaw);
    const start=track.geoReference?Math.floor((car.d-(chase?24:12))/12)*12:Math.floor((car.d-(chase?24:12))/3.5)*3.5;
    const distances=track.geoReference?gpRoadDistances(car.d,chase,track):[];
    let d=start;
    if(track.geoReference)d=distances.at(-1);
    else{
      const end=car.d+414;
      while(d<end){distances.push(d);d+=d-car.d<93?3.5:d-car.d<229?7:14;}
      distances.push(d);
    }
    if(track.geoReference&&!track.drag)gpEnvironmentDraw(c,track,pose,layers,distances[0],d,quality);
    let far=project(distances.at(-1));
    const rail=track.scene===2?false:true;
    const sections=distances.slice(0,-1).map((dist,i)=>({dist,next:distances[i+1],near:project(dist),far:project(distances[i+1])}));
    if(!track.geoReference)legacyTerrain(c,track,project,sections,ground,theme);
    if(track.geoReference){
      sections.sort((a,b)=>(b.near.z+b.far.z)-(a.near.z+a.far.z));
      // Shared opaque asphalt underlay prevents hairline terrain-colored
      // cracks between antialiased adjacent road polygons.
      const basePath=new Path2D();
      for(const {near,far,dist,next} of sections){
        const points=track.nordschleifeDevelopment?clipped([xyz(near,-track.widthAt(dist,-1)),xyz(near,track.widthAt(dist,1)),xyz(far,track.widthAt(next,1)),xyz(far,-track.widthAt(next,-1))]).map(v=>[W*.5+v.x*near.focal/v.z,near.h+v.y*near.focal/v.z]):stripPoints(near,far,-near.trackWidth,near.trackWidth);
        if(points.length<3)continue;
        basePath.moveTo(...points[0]);points.slice(1).forEach(p=>basePath.lineTo(...p));basePath.closePath();
      }
      c.fillStyle='#565d60';c.fill(basePath);
    }else sections.reverse();
    for(const section of sections){
      const {dist,next,near}=section;far=section.far;
      if(track.geoReference&&!track.drag){
        gpQueueLocalRoad(c,track,project,section,car,quality,layers,showLine);
        if(rail&&Math.min(near.z,far.z)<270)for(const side of [-1,1])gpRail(c,track,project,layers,dist,next,side);
        continue;
      }
      if((near.z<PIX_NEAR&&far.z<PIX_NEAR)||(!track.geoReference&&near.z>8&&near.y<far.y-1.6))continue;
      const alternating=Math.floor(dist/14)&1, strip=Math.floor(dist/7)&1;
      if(track.geoReference||near.y>=-35&&far.y<H+63) {
        const w=track.geoReference?near.trackWidth:R.widthAt(track,dist);
        const fog=M.clamp((near.z-142)/310,0,.62);
        const vergeColor=ground[alternating]+(near.z>96?'62':'8a');
        if(track.geoReference)gpMargins(c,track,near,far,dist,next);
        else{
          verge(c,near,far,w+.67,-1,vergeColor);
          verge(c,near,far,w+.67,1,vergeColor);
          quad(c,near,far,-w-.68,w+.68,ground[2]);
        }
        if(theme==='coast'){quad(c,near,far,w+3,w+44,alternating?'#4689a0':'#5096ad');quad(c,near,far,w+2.6,w+3.1,'#e1caa4');}
        if(theme==='desert'){quad(c,near,far,-w-11,-w-.69,alternating?'#b98a5b':'#b38a62');quad(c,near,far,w+.69,w+11,alternating?'#bb9067':'#aa8055');}
        if(theme==='city'||theme==='port')for(const side of [-1,1]){const a=side*(w+1.25),b=side*(w+6.6);quad(c,near,far,Math.min(a,b),Math.max(a,b),strip?'#747f83':'#707b80');}
        // Subtle, non-repeating asphalt patches replace the strong alternating
        // strips on the GP. Haze is applied consistently to road and margins.
        const asphalt=track.geoReference?gpTone('#555b5d',(near.z+far.z)*.5,.98+seeded(Math.floor(dist/36))*.04):theme==='desert'?(alternating?'#a5805d':'#a17a57'):skin.road[alternating];
        const points=quad(c,near,far,-w,w,asphalt);
        if(points.length>=3){
          roadPath.moveTo(...points[0]);points.slice(1).forEach(point=>roadPath.lineTo(...point));roadPath.closePath();
        }
        if(track.scene>=3&&!track.geoReference){
          const curbColor=strip?'#c7473b':'#f2eee0';
          quad(c,near,far,-w-.56,-w+.08,curbColor);quad(c,near,far,w-.08,w+.56,curbColor);
          const runoff=track.geoReference?'#79817c':track.scene===4?'#466579':'#426d69';
          quad(c,near,far,-w-(track.geoReference?4.05:2.31),-w-.59,runoff);
          if(track.geoReference)quad(c,near,far,w+.59,w+4.05,runoff);
          else if(dist>226&&dist<track.length-240)quad(c,near,far,w+.59,w+1.62,runoff);
          if(!track.geoReference&&(dist<220||dist>track.length-240)){
            quad(c,near,far,w+.67,w+4.0,alternating?'#59666a':'#5a6668');
            quad(c,near,far,w+.8,w+.88,skin.line);
          }
        }
        if(track.scene<2&&Math.floor(dist/8)%2===0)quad(c,near,far,-.052,.052,skin.line);
        if(track.scene!==2){
          const edgeColor=track.geoReference?gpTone(skin.line,(near.z+far.z)*.5):skin.line;
          quad(c,near,far,-w+.23,-w+.17,edgeColor);quad(c,near,far,w-.23,w-.17,edgeColor);
        }
        if(!track.geoReference&&((dist<=track.length&&next>=track.length-4)||(track.circuit&&dist<=0&&next>=-4))){
          for(let k=0;k<14;k++) {
            const step=w*2/14, q=-w+step*k;
            quad(c,near,far,q,q+step,(k+strip)%2?'#e3e7d5':'#28383b');
          }
        }
        if(track.scene===4){
          const flash=(Math.sin(dist*.084)*.5+.5)**6;
          if(flash>.04)quad(c,near,far,-w+1.15,w-.92,'#98c6d6'+Math.round(flash*35).toString(16).padStart(2,'0'));
        }
        if(near.z<178){
          if(!track.geoReference)for(const side of [-1,1]){
            const shoulder=side*(w+.46),outer=side*(w+.62);
            quad(c,near,far,Math.min(shoulder,outer),Math.max(shoulder,outer),theme==='desert'?'#d7ad77':'#a9aca5');
            if(track.scene!==2&&Math.floor(dist/5)%3===0){const edge=side*(w-.47);quad(c,near,far,edge-.025,edge+.025,'#131d2350');}
          }
          for(let j=0;j<(track.geoReference?(near.z<85?quality.speckle:Math.min(2,quality.speckle)):12);j++){
            const rand=seeded(Math.floor(dist)*17+j), lane=(rand-.5)*w*(j<7?1.87:4.85);
            const p=project(dist+Math.max(0,next-dist)*D.hash(j,Math.floor(dist),5),lane);
            if(p.z<1.6||track.geoReference&&(p.x<-30||p.x>W+30||p.y<-30||p.y>H+30))continue;
            const width=Math.min(j<7?13:29,p.s*(.022+rand*.18));
            const color=j<7?(track.scene===2?'#3229238a':'#2230396b'):(track.scene===0?'#9f957660':'#99aa7c69');
            rect(c,p.x,p.y,width,.60+rand*1.25,color);
          }
          if(track.scene>0&&!track.geoReference)for(const side of [-1,1]){
            const verge=w+1.5+seeded(Math.floor(dist/12)+side*21)*.58;
            const l=verge*side,r=(verge+.65)*side;
            const color=track.scene===2?'#8a80604f':track.scene===4?'#7b816d45':'#a0a48150';
            quad(c,near,far,Math.min(l,r),Math.max(l,r),color);
          }
          const corner=Math.abs(track.at(dist+9).k);
          if(track.scene>=3&&corner>.0017)for(const lane of [-2.1,2.63])
            quad(c,near,far,lane-.108,lane+.109,corner>.006?'#18242956':'#24303630');
        }
        if(rail&&Math.min(near.z,far.z)<270&&track.geoReference){
          for(const sgn of [-1,1])gpRail(c,track,project,layers,dist,next,sgn);
        }else if(rail&&near.z<270&&!track.geoReference){
          for(const sgn of [-1,1]){
            const outer=R.barrier(track,dist,sgn)*sgn;
            const nextOuter=R.barrier(track,next,sgn)*sgn;
            const gp=track.geoReference?renderEdge(track,dist,sgn):null;
            const wall=gp&&gp.pit>.5,railHeight=wall?1.12:.76;
            const a=project(dist,outer,railHeight),b=project(next,nextOuter,railHeight);
            if(a.z<PIX_NEAR||b.z<PIX_NEAR)continue;
            layers.push({depth:a.z+.7,paint(){
              if(wall){const af=project(dist,outer),bf=project(next,nextOuter);poly(c,[[af.x,af.y],[bf.x,bf.y],[b.x,b.y],[a.x,a.y]],'#92958d');line(c,a.x,a.y,b.x,b.y,'#d1d2c8',M.clamp(near.s*.10,1,6));return;}
              line(c,a.x,a.y,b.x,b.y,track.scene===4?'#879aa1':'#a3aca4',M.clamp(near.s*.133,1,8));
              line(c,a.x,a.y+a.s*.11,b.x,b.y+b.s*.11,'#3b4e4e',M.clamp(near.s*.087,.5,5));
              if(gp){line(c,a.x,a.y+a.s*.23,b.x,b.y+b.s*.23,'#84918c',M.clamp(near.s*.12,.7,7));
                const topA=project(dist,outer,2.9),topB=project(next,nextOuter,2.9);
                line(c,topA.x,topA.y,topB.x,topB.y,'#87978b85',M.clamp(near.s*.035,.6,2));
                if(near.z<110){for(let j=1;j<=3;j++)line(c,a.x,a.y+(topA.y-a.y)*j/4,b.x,b.y+(topB.y-b.y)*j/4,'#74847950',.7);}
              }
              const poleD=Math.ceil(dist/8)*8;
              if(poleD<next){
                const side=R.barrier(track,poleD,sgn)*sgn;
                const foot=project(poleD,side),head=project(poleD,side,gp?2.9:.68);
                if(foot.z<PIX_NEAR)return;
                line(c,foot.x,foot.y,head.x,head.y,'#4c5856',M.clamp(head.s*.153,1,8));
                const size=M.clamp(head.s*.085,1.3,5);
                ellipse(c,head.x,head.y-1,size,size*.65,sgn>0?'#ffe9b3':'#d48665');
              }
            }});
          }
        }
        if(!track.geoReference&&fog>.01)quad(c,near,far,-w-.63,w+.63,skin.fog+Math.round(fog*149).toString(16).padStart(2,'0'));
        if(showLine)paintRacingLine(c,track,car,near,far,dist,next);
      }
      if(!track.geoReference&&track.scene>=3){
        if(!track.geoReference&&dist<=60&&next>60)layers.push({depth:project(60).z,paint:()=>gantry(c,project,60,track)});
        if(dist<=track.length&&next>track.length)layers.push({depth:project(track.length).z,paint:()=>gantry(c,project,track.length,track)});
      }
      const group=Math.floor(next/28);
      if(!track.geoReference&&Math.floor(dist/28)!==group&&near.z<335)for(const side of [-1,1]){
        const place=track.width+(track.scene===2?3.2:6.7)+seeded(group+side*2)*4.3;
        const p=project(group*28,place*side,-vergeDrop(place-track.width-.67));
        if(p.z<PIX_NEAR)continue;
        layers.push({depth:p.z,paint(){
          const n=group+(side===1?109:0);
          if(!S.landmark(c,p,theme,n,side)&&!S.landscape(c,p,track.scene,n,side)){
            if(track.scene>=3&&(n&3)===1)S.grandstand(c,p,track.scene,n,side);
            else pole(c,p.x,p.y,p.s,track.scene,n,side);
          }
          if(group%8===2)post(c,project(group*28,(track.width+1.6)*side),track.scene,group);
          if(track.scene===0&&(group+(side===1?2:0))%4===0)warehouse(c,project,group*28,side,track,group);
          if(track.scene===2&&theme!=='desert'&&group%3!==1){
            const tree=project(group*28+6,(place+4.7)*side,-vergeDrop(place+4.03-track.width));
            S.landscape(c,tree,track.scene,n+52,side);
          }
        }});
      }
      const foliage=Math.floor(next/12);
      if(!track.geoReference&&Math.floor(dist/12)!==foliage&&near.z<210)for(const side of [-1,1]){
        const place=track.width+2.0+seeded(foliage*3+side)*2.6;
        const p=project(foliage*12,side*place,-vergeDrop(place-track.width-.67));
        if(p.z>PIX_NEAR)layers.push({depth:p.z,paint:()=>S.vergeDetail(c,p,theme,foliage,side)});
      }
      far=near;
    }
    if(track.geoReference&&!track.drag){
      queueGPArchitecture(c,track,pose,layers,quality);
      queueGPFurniture(c,race,pose,layers,quality);
    }else{
      D.grain(c,'concrete',-65,horizon+22,W+130,H-horizon+65,.10);
      c.save();c.clip(roadPath);D.grain(c,track.scene===2?'concrete':'asphalt',-80,horizon,W+160,H-horizon+95,.26);c.restore();
      if(!options.poster)paintMotion(c,project,track,car.d,car.v,reducedMotion);
    }
    for(const driver of race.cars){
      const local=driver.id===seat;
      if(local&&(!chase||options.poster))continue;
      const p=project(driver.d,driver.x,.055);
      if(p.z<2.1||p.s<1.6||p.x<-Math.max(126,p.s*3)||p.x>W+Math.max(126,p.s*3))continue;
      const at=track.at(driver.d),heading=at.heading+driver.yaw;
      const grade=(track.at(driver.d+2).y-track.at(driver.d-2).y)/4;
      const roadProjection=raceCarProjection(p,heading,yaw,grade,driver.yaw);
      const wx=at.x+Math.cos(at.heading)*driver.x,wz=at.z-Math.sin(at.heading)*driver.x;
      const dx=pose.x-wx,dz=pose.z-wz;
      const relative=[Math.cos(heading)*dx-Math.sin(heading)*dz,pose.y-at.y-.055,
        -(Math.sin(heading)*dx+Math.cos(heading)*dz)];
      const scale=p.s;
      const baseDepth=gpCarLayerDepth(p.z,M.MODELS[driver.profile.model].size,heading-yaw);
      const depth=track.geoReference&&!track.drag?carGroundDepth(baseDepth,driver,layers):baseDepth;
      layers.push({depth,kind:'car',paint(){
        A.vehicle(c,driver.profile,[p.x,p.y],scale,{view:relative,exposure:track.scene===4?.93:1.19,
          livery:driver.profile.model>=3,roadProjection,...motion[driver.id],steer:driver.steering,roll:driver.roll,pitch:driver.pitch});
        if(!local&&!options.poster&&p.s>14)lettering(c,race.online?'Gegner':String(driver.id+1),p.x,p.y-p.s*1.52,
          M.clamp(p.s*.49,9,15),'#f4eddd',750,'center');
      }});
    }
    if(track.geoReference&&!track.drag)gpPaintLayers(c,layers,options.layerAudit);
    else layers.sort((a,b)=>b.depth-a.depth).forEach(layer=>layer.paint?layer.paint():poly(c,layer.xy,layer.color));
    if(track.scene===4)rect(c,-55,-28,W+110,H+58,gradient(c,0,0,0,H,[[0,'#0f1b3e20'],[.60,'#192a4108'],[1,'#0e203460']]));
    c.restore();
    if(!options.poster&&view==='hood')hood(c,car);
    else if(!options.poster&&!chase)dashboard(c,car,track,race.elapsed);
    if(hit>0)rect(c,0,0,W,H,gradient(c,0,0,W,0,[[0,`rgba(211,106,82,${hit*.67})`],[.23,'#d36a5200'],
      [.77,'#d36a5200'],[1,`rgba(211,106,82,${hit*.67})`]]));
    const sweep=gradient(c,0,0,W,0,[[0,'#06141930'],[.16,'#10232200'],[.84,'#10232200'],[1,'#06141930']]);
    rect(c,0,0,W,H,sweep);
    if(!options.poster&&race.mode!=='drag'){
      const map=R.courseMap(track),x=19,y=19,scale=.99;
      c.save();c.translate(x,y);c.scale(scale,scale);
      round(c,0,0,92,92,10,'#101d27cc','#83949c88');
      c.beginPath();map.points.forEach(([px,py],i)=>i?c.lineTo(px,py):c.moveTo(px,py));c.strokeStyle='#10181f';c.lineWidth=6;c.lineCap='round';c.lineJoin='round';c.stroke();c.strokeStyle='#a5b7ba';c.lineWidth=2.8;c.stroke();
      const [fx,fy]=map.at(track.length);rect(c,fx-2.6,fy-2.6,5.2,5.2,'#f1e7d2');
      for(const driver of race.cars){if(driver.id===seat)continue;const [px,py]=map.at(driver.d);ellipse(c,px,py,2.4,2.4,'#e2966b');}
      const [px,py]=map.at(car.d);ellipse(c,px,py,4.2,4.2,'#102029');ellipse(c,px,py,3.2,3.2,'#8ef0c8');
      c.restore();
      const ahead=Math.max(18,Math.min(85,car.v*1.35)),turn=R.roundAngle(track.at(car.d+ahead).heading-track.at(car.d).heading);
      if(track.cornerMarkers){
        const nextCorner=track.cornerMarkers.find(p=>p.d>=car.d-15);
        if(nextCorner&&nextCorner.d-car.d<260){round(c,116,65,215,34,8,'#172632d9','#899c9e6d');lettering(c,'T'+nextCorner.n+' · '+nextCorner.name,125,79,10,'#e4ede6',750);lettering(c,Math.max(0,Math.round(nextCorner.d-car.d))+' m',125,93,10,'#f8d59a',750);}
      }
      if(Math.abs(turn)>.115){
        const label=Math.abs(turn)>.43?'ENGE KURVE':'KURVE';
        round(c,116,22,121,34,8,'#172632d9','#899c9e6d');
        lettering(c,turn>0?'↱':'↰',131,47,24,'#f8d59a',850,'center');
        lettering(c,label,148,44,12,'#efede1',750);
      }
    }
    if(race.countdown>0&&!options.poster){
      const text=String(Math.ceil(race.countdown));
      round(c,W/2-51,H*.44-45,102,90,17,'#152625d9','#c8ae77');
      lettering(c,text,W/2,H*.44+26,70,'#f2dfad',820,'center');
    }
  }

  const previews=new Map();
  function posterRace(index){
    const profile={model:index<2?3:4,color:2,upgrades:[],wear:0,setup:'balance'};
    const race=R.create(index,[profile]);
    const at=[139,477,598,615,716,410,590,810,45,42,36][index]??race.track.length*.22;
    race.countdown=0;race.elapsed=16;race.cars[0].d=at;race.cars[0].x=-1.85;race.cars[0].v=38;
    for(let i=1;i<race.cars.length;i++){
      const other=race.cars[i];
      other.profile={...profile,model:i%2?3:4,color:(i+2)%8};
      other.d=i===1?at+35:i===2?at+76:at-45-i;
      other.x=i%2?2.45:-2.7;
    }
    return race;
  }
  function preview(index){
    if(previews.has(index))return previews.get(index);
    const canvas=document.createElement('canvas');canvas.width=480;canvas.height=270;
    const c=canvas.getContext('2d',{alpha:false});c.scale(.5,.5);
    road(c,posterRace(index),0,'chase',{poster:true});
    const image=canvas.toDataURL('image/jpeg',.9);
    previews.set(index,image);return image;
  }
  function cover(){
    const canvas=document.createElement('canvas');canvas.width=960;canvas.height=540;
    const c=canvas.getContext('2d',{alpha:false});
    road(c,posterRace(3),0,'chase',{poster:true});
    const amber=radial(c,749,166,341,'#ffe5b02f','#ffdea100');
    rect(c,0,0,W,H,amber);
    A.vehicle(c,{model:4,color:2,upgrades:['aero']},[550,442],164,
      {view:[-6.0,2.1,-7.7],livery:true,paint:'#c72b21',exposure:1.24});
    rect(c,0,0,W,H,gradient(c,0,355,0,H,[[0,'#111a2100'],[1,'#151c2973']]));
    return canvas.toDataURL('image/jpeg',.93);
  }
  root.GarageRepublicRoad={road,camera,space,preview,cover,gpArchitecture,gpEnvironment,gpFurniture,gpStartSignal,gpNearby,gpRemoteSection,gpTone,gpLight,gpFaces,gpTerrainCoarse,gpQuality,gpQualityController,gpRoadDistances,gpClipSegment,gpSurfaceDepth,gpPaintLayers,gpCarLayerDepth,carGroundDepth,raceCarProjection,racingLineOffset,racingLineSpeed,racingLineColor,racingArrowPolygon,legacyTerrain,buildNearestIndex};
})(globalThis);
