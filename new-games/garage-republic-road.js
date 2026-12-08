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
  const xyz=(p,side)=>({x:p.dx+p.nx*side,y:p.dy,z:p.z+p.dz*side});
  const PIX_NEAR=1.18;
  const vergeDrop=span=>M.clamp(span*.21,0,2.4);
  function clipped(points){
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
  function gpMargins(c,track,p,q,d,next){
    for(const side of [-1,1]){
      const a=R.gpEdge(track,d,side),b=R.gpEdge(track,next,side),alt=Math.floor(d/5)%2;
      const band=(from,to,col)=>gpStrip(c,p,q,[from(a),to(a)],[from(b),to(b)],side,col);
      band(e=>e.road,e=>e.barrier+9,alt?'#678251':'#647e4f');
      band(e=>e.road,e=>e.asphalt,alt?'#777e7a':'#747b77');
      band(e=>e.asphalt,e=>e.gravel,alt?'#b8a78a':'#b2a183');
      band(e=>e.gravel,e=>e.barrier,alt?'#657d4c':'#62794b');
      if(a.kerb>.04||b.kerb>.04){
        band(e=>e.road-.045,e=>e.road+e.kerb,Math.floor(d/3.5)%2?'#b63c32':'#eee9d9');
        band(e=>e.road+e.kerb,e=>Math.min(e.asphalt,e.road+e.kerb+.42),'#547d55');
      }
      if(a.pit>0||b.pit>0){
        band(e=>e.road+.15,e=>e.road+.88,'#777e7c');
        band(e=>(e.pitInner??e.barrier+.65),e=>(e.pitOuter??e.barrier+.65),'#515a60');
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

  function camera(track,car,view,rig,dt,reducedMotion=false){
    const at=track.at(car.d),chase=view==='chase';
    const heading=at.heading+car.yaw;
    const speed=Math.max(0,car.v), curve=track.at(car.d+Math.min(65,13+speed*.79));
    const px=at.x+Math.cos(at.heading)*car.x,pz=at.z-Math.sin(at.heading)*car.x;
    const lead=R.roundAngle(curve.heading-heading);
    const ls=M.clamp(car.steering*7+Math.sin(lead)*1.3,-1.55,1.55);
    const speedMix=M.clamp(speed/64,0,1);
    const behind=chase?7.1+3.1*speedMix: view==='hood'?-.75:.49;
    const ahead=track.at(car.d+18);
    const pitch=M.clamp((ahead.y-at.y)/18,-.21,.21);
    const desired={
      x:px-Math.sin(heading)*behind+Math.cos(heading)*(chase?ls:0),
      y:at.y+(chase?2.75+Math.min(1.09,speed*.024):view==='hood'?1.09:1.55),
      z:pz-Math.cos(heading)*behind-Math.sin(heading)*(chase?ls:0),
      yaw:heading+(chase?M.clamp(lead*.48,-.32,.32):M.clamp(lead*.075,-.09,.09)),
      horizon:(chase?224:view==='hood'?232:238)+pitch*83-(chase?Math.abs(ls)*1.3:0),
      focal:(chase?555:536)-speedMix*(reducedMotion?31:chase?102:88),
      roll:reducedMotion?0:M.clamp((car.steering*.070+lead*.018+(car.roll||0)*.21)*M.clamp(speed/16,0,1),-.033,.033)*(chase?1:.64)
    };
    if(!rig)return {...desired};
    if(rig.view!==view||Math.hypot((rig.x??desired.x)-desired.x,(rig.z??desired.z)-desired.z)>32){
      Object.assign(rig,desired);rig.view=view;
    }else{
      const follow=1-Math.exp(-dt*(chase?6.6:18));
      for(const field of ['x','y','z','horizon','focal','roll'])rig[field]+=(desired[field]-rig[field])*follow;
      rig.yaw+=R.roundAngle(desired.yaw-rig.yaw)*(1-Math.exp(-dt*(chase?7.2:16)));
    }
    return {...rig};
  }

  function space(race,car,view,cameraState,dt,reducedMotion) {
    const track=race.track;
    const pose=camera(track,car,view,cameraState,dt,reducedMotion),{yaw,horizon,focal}=pose;
    const sin=Math.sin(yaw),cos=Math.cos(yaw);
    function project(d,side=0,height=0) {
      const t=track.at(d),dx=t.x+Math.cos(t.heading)*side-pose.x,dz=t.z-Math.sin(t.heading)*side-pose.z;
      const forward=sin*dx+cos*dz;
      const scale=focal/Math.max(PIX_NEAR,forward);
      const horizontal=cos*dx-sin*dz, vertical=pose.y-t.y-height;
      return {x:W*.5+horizontal*scale,y:horizon+vertical*scale,z:forward,s:scale,dx:horizontal,dy:vertical,
        h:horizon,nx:Math.cos(t.heading-yaw),dz:Math.sin(yaw-t.heading),focal,trackWidth:track.geoReference?R.widthAt(track,d):0};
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

  function road(c,race,seat,view,options={}){
    const track=race.track,car=race.cars[seat], skin=skins[track.scene];
    const dt=options.dt??1/60,reducedMotion=options.reducedMotion;
    const {project,horizon,yaw,pose}=space(race,car,view,options.rig,dt,reducedMotion);
    const motion=race.cars.map(driver=>motionOf(driver,options.motion,dt));
    const chase=view==='chase';
    const ground=S.ground(race), roadPath=new Path2D(), layers=[];
    const theme=track.theme||'drag';
    c.save();
    const hit=options.poster||reducedMotion?0:car.hit;
    const bump=options.poster||reducedMotion?0:Math.min(1,car.v/62);
    c.translate(W*.5+Math.sin(race.elapsed*36)*hit*6,H*.5+Math.sin(car.d*1.9)*bump*.85);
    c.rotate(pose.roll+Math.sin(race.elapsed*32)*hit*.026);
    c.scale(1.045,1.045);
    c.translate(-W*.5,-H*.5);
    rect(c,-60,-45,W+120,H+90,gradient(c,0,horizon-20,0,H+60,[[0,skin.fog],[.22,ground[0]],[1,ground[1]]]));
    S.skyOverlay(c,track.scene,horizon,yaw);
    S.ridge(c,track.scene,horizon,yaw);
    S.horizonTheme(c,theme,horizon,yaw);

    const start=Math.floor((car.d-(chase?24:12))/3.5)*3.5;
    const distances=[];
    let d=start;
    while(d<car.d+414){distances.push(d);d+=d-car.d<93?3.5:d-car.d<229?7:14;}
    distances.push(d);
    let far=project(distances.at(-1));
    const rail=track.scene===2?false:true;
    for(let i=distances.length-2;i>=0;i--){
      const dist=distances[i],near=project(dist),next=distances[i+1];
      if((near.z<PIX_NEAR&&far.z<PIX_NEAR)||(near.z>8&&near.y<far.y-1.6)){far=near;continue;}
      const alternating=Math.floor(dist/14)&1, strip=Math.floor(dist/7)&1;
      if(near.y>=-35&&far.y<H+63) {
        const w=R.widthAt(track,dist);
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
        const points=quad(c,near,far,-w,w,theme==='desert'?(alternating?'#a5805d':'#a17a57'):skin.road[alternating]);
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
          quad(c,near,far,-w+.23,-w+.17,skin.line);quad(c,near,far,w-.23,w-.17,skin.line);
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
          for(let j=0;j<12;j++){
            const rand=seeded(Math.floor(dist)*17+j), lane=(rand-.5)*w*(j<7?1.87:4.85);
            const p=project(dist+Math.max(0,next-dist)*D.hash(j,Math.floor(dist),5),lane);
            if(p.z<1.6)continue;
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
        if(rail&&near.z<270){
          for(const sgn of [-1,1]){
            const outer=R.barrier(track,dist,sgn)*sgn;
            const nextOuter=R.barrier(track,next,sgn)*sgn;
            const gp=track.geoReference?R.gpEdge(track,dist,sgn):null;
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
        if(fog>.01)quad(c,near,far,-w-.63,w+.63,skin.fog+Math.round(fog*149).toString(16).padStart(2,'0'));
      }
      if(track.geoReference){
        // Physical starting boxes painted at 8 m intervals, actual start line remains at lap zero.
        for(const offset of [0,track.length])if(dist<=offset&&next>offset){
          const p=project(offset-.7),q=project(offset+.7),width=R.widthAt(track,offset);
          const mid=project(offset),cells=20;
          for(let j=0;j<cells;j++){
            const l=-width+j*2*width/cells,h=-width+(j+1)*2*width/cells;
            variableStrip(c,p,mid,l,h,l,h,j%2?'#293135':'#e5e5dd');
            variableStrip(c,mid,q,l,h,l,h,j%2?'#e5e5dd':'#293135');
          }
          layers.push({depth:project(offset).z,paint:()=>gantry(c,project,offset,track)});
        }
        const lap=((dist%track.length)+track.length)%track.length;
        if(lap>track.length-100&&near.z<110&&Math.floor(dist/8)!==Math.floor(next/8)){
          const mark=Math.ceil(dist/8)*8,side=Math.floor(mark/8)%2?1:-1;
          const p=project(mark,side*1.9),q=project(mark+.23,side*1.9);
          if(p.z>PIX_NEAR&&q.z>PIX_NEAR)variableStrip(c,p,q,-1.05,1.05,-1.05,1.05,'#e2e4df');
        }
      }else if(track.scene>=3){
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
    D.grain(c,'concrete',-65,horizon+22,W+130,H-horizon+65,.10);
    c.save();c.clip(roadPath);D.grain(c,track.scene===2?'concrete':'asphalt',-80,horizon,W+160,H-horizon+95,.26);c.restore();
    if(!options.poster)paintMotion(c,project,track,car.d,car.v,reducedMotion);
    for(const driver of race.cars){
      const local=driver.id===seat;
      if(local&&(!chase||options.poster))continue;
      const p=project(driver.d,driver.x,.018);
      if(p.z<2.1||p.s<1.6||p.x<-126||p.x>W+126||(!local&&p.y<horizon-11))continue;
      const at=track.at(driver.d),heading=at.heading+driver.yaw;
      const wx=at.x+Math.cos(at.heading)*driver.x,wz=at.z-Math.sin(at.heading)*driver.x;
      const dx=pose.x-wx,dz=pose.z-wz;
      const relative=[Math.cos(heading)*dx-Math.sin(heading)*dz,Math.max(1.1,pose.y-at.y),
        -(Math.sin(heading)*dx+Math.cos(heading)*dz)];
      const scale=Math.min(148,p.s*(local?.98:.89));
      layers.push({depth:p.z,paint(){
        A.vehicle(c,driver.profile,[p.x,p.y],scale,{view:relative,exposure:track.scene===4?.93:1.19,
          livery:driver.profile.model>=3,detail:local||scale>=36,...motion[driver.id],steer:driver.steering,roll:driver.roll,pitch:driver.pitch});
        if(!local&&!options.poster&&p.s>14)lettering(c,race.online?'Gegner':String(driver.id+1),p.x,p.y-p.s*1.52,
          M.clamp(p.s*.49,9,15),'#f4eddd',750,'center');
      }});
    }
    layers.sort((a,b)=>b.depth-a.depth).forEach(layer=>layer.paint());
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
    const at=[139,477,598,615,716,410,590,810,470][index]??race.track.length*.22;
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
  root.GarageRepublicRoad={road,camera,preview,cover};
})(globalThis);
