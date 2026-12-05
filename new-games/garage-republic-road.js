(function (root) {
  'use strict';
  const M=root.GarageRepublicModel,A=root.GarageRepublicArt,D=root.GarageRepublicDetail,R=root.GarageRepublicRace;
  const {VW:W,VH:H,gradient,rect,poly,ellipse,round,line,radial,lettering}=A;
  const TAU=Math.PI*2;
  const skyCache=[];
  const skins=[
    {sky:['#273d53','#81999e','#e7b492'],terrain:['#5f686a','#646d6f'],road:['#555e61','#576064'],hill:'#536b72',fog:'#bac0ad',line:'#d0cfc0',object:'#40545c'},
    {sky:['#417b9b','#9eb7bc','#dbd9bc'],terrain:['#687c58','#728660'],road:['#50595b','#535d5f'],hill:'#729086',fog:'#c0cfc0',line:'#f0ebc9',object:'#385e55'},
    {sky:['#3b6365','#8ba79f','#bfd2b2'],terrain:['#566749','#62724e'],road:['#897158','#8e765a'],hill:'#5b7d73',fog:'#afbba0',line:'#cdbea3',object:'#405c49'},
    {sky:['#447caa','#9bbfce','#e3e1c4'],terrain:['#618264','#6a8c6b'],road:['#555b62','#585f66'],hill:'#7d9da2',fog:'#c7d5ca',line:'#f2eee0',object:'#596f78'},
    {sky:['#172434','#394859','#747b81'],terrain:['#34484c','#3a4e52'],road:['#3d4c55','#43545d'],hill:'#4b6069',fog:'#87979d',line:'#c7d4d2',object:'#394f5b'}
  ];

  function seeded(n){const k=Math.sin(n*127.1+31.7)*43758.5453;return k-Math.floor(k);}
  const atSide=(p,side)=>{
    const zoom=514/Math.max(.7,p.z+p.dz*side);
    return [W*.5+(p.dx+p.nx*side)*zoom,p.h+p.dy*zoom];
  };
  const quad=(c,p,q,left,right,color)=>poly(c,[atSide(p,left),atSide(p,right),atSide(q,right),atSide(q,left)],color);

  function sky(scene) {
    if(skyCache[scene])return skyCache[scene];
    const canvas=document.createElement('canvas');canvas.width=W;canvas.height=290;
    const c=canvas.getContext('2d'),skin=skins[scene];
    rect(c,0,0,W,290,gradient(c,0,0,0,232,[[0,skin.sky[0]],[.56,skin.sky[1]],[1,skin.sky[2]]]));
    const sx=scene===4?760:680,sy=scene===4?63:85;
    ellipse(c,sx,sy,140,111,radial(c,sx,sy,136,scene===4?'#d7e5df35':'#fff0bf85','#f3e7ae00'));
    ellipse(c,sx,sy,scene===4?15:19,scene===4?15:19,scene===4?'#e1e6ddcc':'#ffe6babb');
    for(let i=0;i<32;i++){
      const x=seeded(i+scene*13)*W,y=35+seeded(71+i)*119;
      const span=22+seeded(i+379)*116;
      for(let j=0;j<9;j++){
        const q=seeded(i*13+j+scene), xx=x+(j-4)*span*.18, yy=y+Math.sin(j*.52+i)*2.6;
        ellipse(c,xx,yy,span*(.21+q*.17),1+q*4.8,radial(c,xx,yy,span*.38,'#f1e7d044','#f1e7d000'));
      }
    }
    const mountain=(off,amp,height,color)=>{
      const points=[[0,260]];
      for(let x=0;x<=W;x+=16){
        const y=height-Math.abs(Math.sin(x*.006+off)*.7+Math.sin(x*.013+off)*.24+Math.sin(x*.029+off)*.06)*amp;
        points.push([x,y]);
      }
      points.push([W,260]);poly(c,points,color);
    };
    mountain(.5,scene===1?101:61,214,'#8ba2a5');
    mountain(2.6,scene===1?83:43,222,scene===4?'#5c6873':'#718f90');
    mountain(1.7,scene===1?77:39,232,skin.hill);
    if(scene===0){
      for(let i=0;i<31;i++){
        const x=i*33,h=12+seeded(i)*46,y=235-h;
        rect(c,x,y,24+seeded(i+66)*26,h,'#4e656de6');
        if(i%3===0)line(c,x+3,y,x+3,y-17,'#485d62',2);
        for(let j=0;j<3;j++)rect(c,x+5+j*7,y+6,3,7,'#d7cba972');
      }
      for(let i=0;i<5;i++){
        const x=116+i*173,y=146+(i%2)*18;
        line(c,x,231,x,y,'#485c63',3);
        line(c,x-40,y,x+64,y,'#536970',2.4);
        line(c,x,y-13,x+55,y,'#667d7f',1.7);
        line(c,x+49,y,x+49,y+36,'#576d6e',1);
      }
    }
    if(scene===2){
      for(let i=0;i<66;i++){
        const x=i*15,h=16+seeded(i+235)*38;
        poly(c,[[x-h*.42,232],[x,232-h],[x+h*.54,232]],i%2?'#4c6d60':'#536f64');
      }
    }
    rect(c,0,244,W,46,skin.terrain[0]);
    return skyCache[scene]=canvas;
  }

  function space(race,car,view) {
    const track=race.track, at=track.at(car.d), chase=view==='chase';
    const yaw=at.heading+car.yaw;
    const sin=Math.sin(yaw),cos=Math.cos(yaw);
    const behind=chase?9.35:view==='hood'?-.82:.52;
    const cx=at.x+Math.cos(at.heading)*car.x-sin*behind,cz=at.z-Math.sin(at.heading)*car.x-cos*behind;
    const cy=at.y+(chase?3.77:view==='hood'?1.11:1.55);
    const horizon=chase?220:view==='hood'?233:238;
    function project(d,side=0,height=0) {
      const t=track.at(d),dx=t.x+Math.cos(t.heading)*side-cx,dz=t.z-Math.sin(t.heading)*side-cz;
      const forward=sin*dx+cos*dz;
      const scale=514/Math.max(.7,forward);
      const horizontal=cos*dx-sin*dz, vertical=cy-t.y-height;
      return {x:W*.5+horizontal*scale,y:horizon+vertical*scale,z:forward,s:scale,dx:horizontal,dy:vertical,
        h:horizon,nx:Math.cos(t.heading-yaw),dz:Math.sin(yaw-t.heading)};
    }
    return {project,horizon,yaw};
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
    const width=track.width+1.6;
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

  function backdrop(c,scene,horizon,turn,x) {
    const slice=sky(scene);
    rect(c,0,0,W,H,gradient(c,0,0,0,H,[[0,skins[scene].sky[0]],[.51,skins[scene].terrain[0]],[1,skins[scene].terrain[1]]]));
    const shift=M.clamp(turn*50,-74,74)+x*1.6;
    c.drawImage(slice,-90+shift,horizon-239,W+180,290);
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

  function road(c,race,seat,view){
    const track=race.track,car=race.cars[seat], skin=skins[track.scene];
    const {project,horizon,yaw}=space(race,car,view);
    const chase=view==='chase';
    const turn=R.roundAngle(yaw);
    backdrop(c,track.scene,horizon,turn,car.x);

    const carByDistance=race.cars.filter(d=>d.id!==seat&&d.d>car.d-4&&d.d<car.d+255).sort((a,b)=>b.d-a.d);
    const start=Math.floor((car.d-(chase?7:2))/3.5)*3.5;
    const distances=[];
    let d=start;
    while(d<car.d+335){distances.push(d);d+=d-car.d<93?3.5:d-car.d<185?7:14;}
    distances.push(d);
    let far=project(distances.at(-1)), nextRival=0;
    const rail=track.scene===2?false:true;
    for(let i=distances.length-2;i>=0;i--){
      const dist=distances[i],near=project(dist),next=distances[i+1];
      if(near.z < .8 || near.y<far.y-.5){far=near;continue;}
      const alternating=Math.floor(dist/14)&1, strip=Math.floor(dist/7)&1;
      if(near.y>=0&&far.y<H+22) {
        const w=track.width;
        const fog=M.clamp((near.z-147)/267,0,.62);
        rect(c,0,far.y,W,near.y-far.y+1,skin.terrain[alternating]);
        quad(c,near,far,-w-.65,w+.65,track.scene===2?'#8f8565':'#767b72');
        quad(c,near,far,-w,w,skin.road[alternating]);
        if(track.scene>=3){
          const curbColor=strip?'#ad695b':'#e0dbca';
          quad(c,near,far,-w-.51,-w+.07,curbColor);quad(c,near,far,w-.07,w+.51,curbColor);
          if(dist<220||dist>track.length-240){
            quad(c,near,far,w+.67,w+4.0,'#68797e');
            quad(c,near,far,w+.8,w+.88,skin.line);
          }
        }
        if(track.scene<2&&Math.floor(dist/8)%2===0)quad(c,near,far,-.052,.052,skin.line);
        if(track.scene!==2){
          quad(c,near,far,-w+.23,-w+.17,skin.line);quad(c,near,far,w-.23,w-.17,skin.line);
        }
        if(dist<=track.length && next>=track.length-8){
          for(let k=0;k<14;k++) {
            const step=w*2/14, q=-w+step*k;
            quad(c,near,far,q,q+step,(k+strip)%2?'#e3e7d5':'#28383b');
          }
        }
        if(track.scene===4&&alternating)quad(c,near,far,-w+.4,w-.3,'#83bed015');
        if(fog>.01)rect(c,0,far.y,W,near.y-far.y+1,skin.fog+Math.round(fog*255).toString(16).padStart(2,'0'));
        if(near.z<155){
          for(let j=0;j<9;j++){
            const rand=seeded(Math.floor(dist)*17+j), lane=(rand-.5)*w*(j<5?1.91:3.9);
            const width=Math.min(j<5?11:22,near.s*(.025+rand*.20));
            const y=far.y+(near.y-far.y)*D.hash(j,Math.floor(dist),5);
            const color=j<5?(track.scene===2?'#3f332d6a':'#25343b5a'):(track.scene===0?'#9a96774f':'#9da98053');
            rect(c,near.x+lane*near.s,y,width,.65+rand*1.2,color);
          }
          if(track.scene>=3&&Math.abs(track.at(dist+9).k)>.0038){
            for(const lane of [-2.45,2.4])quad(c,near,far,lane-.087,lane+.087,'#212b3040');
          }
        }
        if(rail&&near.z<270){
          for(const sgn of [-1,1]){
            const pit=track.scene>=3&&(dist<220||dist>track.length-240);
            const outer=(pit&&sgn===1?w+4.18:w+.94)*sgn;
            const a=project(dist,outer,.68),b=project(next,outer,.68);
            line(c,a.x,a.y,b.x,b.y,track.scene===4?'#98adb1':'#a2aaa0',M.clamp(near.s*.125,1,7));
            line(c,a.x,a.y+near.s*.12,b.x,b.y+far.s*.12,'#3b4e4e',M.clamp(near.s*.09,.5,5));
            if(strip===0){
              const ground=project(dist,outer);line(c,ground.x,ground.y,a.x,a.y,'#485350',M.clamp(near.s*.13,1,6));
            }
          }
        }
      }
      if(track.scene>=3){
        if(dist<=60&&next>60)gantry(c,project,60,track);
        if(dist<=track.length&&next>track.length)gantry(c,project,track.length,track);
      }
      const group=Math.floor(next/28);
      if(Math.floor(dist/28)!==group&&near.z<335)for(const side of [-1,1]){
        const place=track.width+(track.scene===2?3.6:6.5)+seeded(group+side*2)*4.3;
        const p=project(group*28,place*side);
        if(p.z>.9)pole(c,p.x,p.y,p.s,track.scene,group+(side===1?109:0),side);
        if(group%8===2)post(c,project(group*28,(track.width+1.6)*side),track.scene,group);
        if(track.scene===0&&(group+(side===1?2:0))%4===0)warehouse(c,project,group*28,side,track,group);
      }
      while(carByDistance[nextRival]&&carByDistance[nextRival].d>=dist){
        const rival=carByDistance[nextRival++];
        const p=project(rival.d,rival.x,.06);
        if(p.z>2&&p.s>=1.8&&p.x>-90&&p.x<W+90&&p.y>horizon+1){
          const heading=track.at(rival.d).heading+rival.yaw-yaw;
          A.vehicle(c,rival.profile,[p.x,p.y],Math.min(114,p.s*.81),{view:[Math.sin(heading)*7.5+(rival.x-car.x)*.19,1.73,Math.cos(heading)*8.2]});
          if(p.s>7)lettering(c,race.online?'Gegner':String(rival.id+1),p.x,p.y-p.s*1.49,
            M.clamp(p.s*.55,9,16),'#f4eddd',750,'center');
        }
      }
      far=near;
    }
    if(chase){
      const p=project(car.d,car.x,.023);
      A.vehicle(c,car.profile,[p.x,Math.min(p.y,H-44)],p.s*.95,{view:[0,3.77,9.35]});
    }else if(view==='hood')hood(c,car);
    else dashboard(c,car,track,race.elapsed);
    if(car.hit>0)rect(c,0,0,W,H,'#cc786426');
    const sweep=gradient(c,0,0,W,0,[[0,'#06141930'],[.16,'#10232200'],[.84,'#10232200'],[1,'#06141930']]);
    rect(c,0,0,W,H,sweep);
    if(race.countdown>0){
      const text=String(Math.ceil(race.countdown));
      round(c,W/2-51,H*.44-45,102,90,17,'#152625d9','#c8ae77');
      lettering(c,text,W/2,H*.44+26,70,'#f2dfad',820,'center');
    }
  }

  root.GarageRepublicRoad={road};
})(globalThis);
