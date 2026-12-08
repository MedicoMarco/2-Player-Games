(function (root) {
  'use strict';

  const M = root.GarageRepublicModel;
  const W = root.GarageRepublicWork;
  const D = root.GarageRepublicDetail;
  const CR = root.GarageRepublicCarRender;
  const TAU = Math.PI * 2;
  const VW = 960, VH = 540;
  const subtract = (a,b) => a.map((n,i)=>n-b[i]);
  const dot = (a,b) => a.reduce((sum,n,i)=>sum+n*b[i],0);
  const cross = (a,b) => [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
  const unit = a => {const l=Math.hypot(...a)||1;return a.map(n=>n/l);};
  const light = unit([-1,1.9,-1.7]);
  const fills = {};
  const tint = (hex, mul, add = 0) => {
    const key = hex + ':' + Math.round(mul * 24) + ':' + add;
    if (fills[key]) return fills[key];
    const rgb = [1,3,5].map(i=>M.clamp(Math.round(parseInt(hex.slice(i,i+2),16)*mul+add),0,255));
    return fills[key] = 'rgb('+rgb.join(',')+')';
  };

  function gradient(c,x,y,x2,y2,stops) {
    const g=c.createLinearGradient(x,y,x2,y2);
    stops.forEach(([p,color])=>g.addColorStop(p,color));
    return g;
  }
  function rect(c,x,y,w,h,style) {c.fillStyle=style;c.fillRect(x,y,w,h);}
  function poly(c,points,style) {
    c.beginPath();
    points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));
    c.closePath();
    c.fillStyle=style;
    c.fill();
  }
  function ellipse(c,x,y,rx,ry,style) {
    c.beginPath();c.ellipse(x,y,rx,ry,0,0,TAU);c.fillStyle=style;c.fill();
  }
  function round(c,x,y,w,h,r,fill,border) {
    c.beginPath();c.roundRect(x,y,w,h,r);
    if(fill){c.fillStyle=fill;c.fill();}
    if(border){c.strokeStyle=border;c.lineWidth=1;c.stroke();}
  }
  function line(c,x,y,x2,y2,color,width=1) {
    c.strokeStyle=color;c.lineWidth=width;c.beginPath();c.moveTo(x,y);c.lineTo(x2,y2);c.stroke();
  }
  function arc(c,x,y,r,a,b,color,width) {
    c.strokeStyle=color;c.lineWidth=width;c.beginPath();c.arc(x,y,r,a,b);c.stroke();
  }
  function radial(c,x,y,r,inner,outer) {
    const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,inner);g.addColorStop(1,outer);return g;
  }
  function lettering(c,content,x,y,size,color,weight=700,align='left') {
    c.font=weight+' '+size+'px system-ui, sans-serif';c.textAlign=align;c.fillStyle=color;c.fillText(content,x,y);
  }

  function buildMesh(model) {
    const [w,l,h] = model.size;
    const s = model.shape;
    const mesh = [];
    let activeWheel;
    function face(points, material, axis) {mesh.push({points,material,axis,wheel:activeWheel});}
    function p(x,y,z){return [x*w/2,y*h,z*l/2];}
    const upper = s===2?[.43,.48,.54,.58,.57,.53,.42]:s===4?[.34,.38,.43,.45,.43,.36,.33]:[.39,.45,.51,.53,.51,.49,.39];
    const coarse = [-1,-.89,-.62,-.09,.36,.76,1];
    const stations = [...new Set([...coarse,-.84,-.77,-.7,-.56,-.49,-.41,.43,.50,.57,.65,.71,.83,.89])].sort((a,b)=>a-b);
    const girth = [.83,.98,1,.96,1,.96,.78];
    const rows = stations.map(z => {
      const i=Math.max(0,coarse.findIndex((position,j)=>j<coarse.length-1&&position<=z&&coarse[j+1]>=z));
      const t=(z-coarse[i])/(coarse[i+1]-coarse[i]);
      const q=girth[i]+(girth[i+1]-girth[i])*t+(s>=3&&z>=.36?.035:0);
      const top=upper[i]+(upper[i+1]-upper[i])*t;
      const offset=Math.min(Math.abs(z+.63),Math.abs(z-.65))*l/2;
      const tire=s===2?.355:.31;
      const arch=offset<tire+.052?(tire+Math.sqrt((tire+.052)**2-offset**2)-.018)/h:.2;
      const foot=Math.min(top-.079,Math.max(.2,arch)), side=Math.min(top-.045,Math.max(.32,foot+.034));
      return [[-q*.84,foot],[-q*.99,side],[-q,top-.017],[-q*.84,top+.05],
              [-q*.54,top+.057],[q*.54,top+.057],[q*.84,top+.05],[q,top-.017],[q*.99,side],[q*.84,foot]].map(([x,y])=>p(x,y,z));
    });
    for(let i=0;i<rows.length-1;i++) for(let j=0;j<rows[i].length-1;j++){
      face([rows[i][j],rows[i][j+1],rows[i+1][j+1],rows[i+1][j]],j===0||j===8?'sill':'paint');
    }
    for (const pos of [0,rows.length-1]) face(rows[pos], 'paint');

    const roofNose=[-.29,-.19,-.36,-.16,-.28][s];
    const roofTail=[.70,.57,.69,.54,.42][s];
    const rake=[-.53,-.57,-.62,-.60,-.54][s];
    const cowl=[.81,.86,.84,.83,.75][s];
    const aw=s===4?.56:.71, glass=s===4?.72:.78;
    const cabin=[
      [[-glass,.54,rake],[glass,.54,rake]],
      [[-aw,.945,roofNose],[aw,.945,roofNose]],
      [[-aw*.91,1,roofTail-.21],[aw*.91,1,roofTail-.21]],
      [[-glass*.94,.53,roofTail],[glass*.94,.53,roofTail]]
    ].map(row=>row.map(q=>p(...q)));
    face([...cabin[0],...cabin[1].slice().reverse()],'trim');
    face([p(-glass*.94,.565,rake-.004),p(glass*.94,.565,rake-.004),p(aw*.94,.928,roofNose-.005),p(-aw*.94,.928,roofNose-.005)],'frontglass','front');
    face([...cabin[1],...cabin[2].slice().reverse()],'paint');
    face([...cabin[2],...cabin[3].slice().reverse()],'trim');
    face([p(-aw*.86,.966,roofTail-.21),p(aw*.86,.966,roofTail-.21),p(glass*.89,.557,roofTail-.004),p(-glass*.89,.557,roofTail-.004)],'frontglass','back');
    for(const side of [0,1]){
      const x=side?1:-1;
      const base1=p(x*glass,.54,rake+.05), far=p(x*glass*.94,.55,roofTail-.045);
      const direction=x===1?'right':'left';
      face([base1,cabin[1][side],cabin[2][side],far],'trim');
      face([p(x*(glass+.006),.557,rake+.082),p(x*(aw+.007),.918,roofNose+.025),
        p(x*(aw*.92+.01),.975,roofTail-.219),p(x*(glass*.94+.01),.57,roofTail-.077)],'sideglass',direction);
      face([p(x*(glass+.008),.53,rake),p(x*(aw+.007),.966,roofNose),p(x*(aw+.013),.971,roofNose+.028),p(x*(glass+.028),.53,rake+.056)],'paint');
      face([p(x*(glass+.014),.553,.13),p(x*(aw*.966+.016),.966,.10),p(x*(aw*.978+.019),.97,.153),p(x*(glass+.022),.557,.175)],'trim',direction);
      face([p(x*.99,.361,-.49),p(x*.97,.366,.49),p(x*.97,.378,.49),p(x*.99,.373,-.49)],'trim',direction);
      face([p(x*.982,.439,.158),p(x*.972,.446,.275),p(x*.971,.426,.275),p(x*.984,.423,.157)],'chrome',direction);
      for (const z of [-.395,.365]) {
        face([p(x*.985,.364,z),p(x*.988,.45,z+.023),p(x*.985,.45,z+.027),p(x*.984,.364,z+.013)],'seam',direction);
      }
      face([p(x*(glass+.004),.617,rake+.11),p(x*.99,.626,rake+.075),p(x*1.04,.617,rake+.17),p(x*(glass+.03),.605,rake+.192)],'paint');
      const lampY=Math.min(.418,upper[0]+.02);
      face([p(x*.40,.329,-1.003),p(x*.814,.323,-1.002),p(x*.778,lampY,-1.003),p(x*.42,lampY+.008,-1.004)],'trim','front');
      face([p(x*.438,.343,-1.009),p(x*.774,.337,-1.009),p(x*.745,lampY-.012,-1.011),p(x*.46,lampY-.004,-1.013)],'lamp','front');
      face([p(x*.683,.345,-1.011),p(x*.774,.342,-1.014),p(x*.744,lampY-.011,-1.014),p(x*.677,lampY-.009,-1.014)],'amber','front');
      face([p(x*.41,.301,1.004),p(x*.799,.315,1.004),p(x*.768,.403,1.005),p(x*.40,.387,1.007)],'trim','back');
      face([p(x*.424,.322,1.009),p(x*.764,.335,1.009),p(x*.743,.391,1.011),p(x*.425,.376,1.012)],'tail','back');
      face([p(x*.523,.341,1.015),p(x*.736,.35,1.015),p(x*.735,.36,1.015),p(x*.523,.35,1.016)],'lamp','back');
      if(s===2){
        face([p(x*.58,.284,-1.012),p(x*.736,.286,-1.012),p(x*.72,.323,-1.012),p(x*.583,.322,-1.012)],'fog','front');
        face([p(x*.88,.478,-.77),p(x*1.014,.465,-.51),p(x*.986,.476,-.50),p(x*.934,.497,-.747)],'trim',direction);
      }
      if(s>=3){
        face([p(x*.53,.215,-1.013),p(x*.765,.22,-1.013),p(x*.747,.282,-1.013),p(x*.55,.274,-1.013)],'grille','front');
        for(let l=0;l<3;l++)face([p(x*(.59+l*.047),.222,-1.018),p(x*(.603+l*.047),.222,-1.018),
          p(x*(.596+l*.047),.268,-1.018),p(x*(.583+l*.047),.268,-1.018)],'chrome','front');
        face([p(x*.992,.355,.48),p(x*1.025,.363,.68),p(x*1.028,.453,.69),p(x*.978,.445,.53)],'trim',direction);
      }
    }
    face([p(-.365,.403,-1.004),p(.365,.403,-1.004),p(.385,.334,-1.006),p(-.385,.334,-1.006)],'grille','front');
    face([p(-.375,.385,-1.009),p(.375,.385,-1.009),p(.375,.391,-1.009),p(-.375,.391,-1.009)],'chrome','front');
    face([p(-.51,.274,-1.007),p(.51,.274,-1.007),p(.44,.213,-1.009),p(-.44,.213,-1.009)],'grille','front');
    for(let i=0;i<13;i++)face([p(-.43+i*.068,.222,-1.013),p(-.410+i*.068,.222,-1.013),
      p(-.410+i*.068,.263,-1.013),p(-.43+i*.068,.263,-1.013)],'sill','front');
    face([p(-.16,.283,-1.016),p(.16,.283,-1.016),p(.16,.318,-1.016),p(-.16,.318,-1.016)],'plate','front');
    face([p(-.18,.222,1.016),p(.18,.222,1.016),p(.18,.282,1.016),p(-.18,.282,1.016)],'plate','back');
    if(s>=3){
      for(const x of [-.57,.57]) face([p(x-.035,.40,.77),p(x+.035,.40,.77),p(x+.035,cowl*.68,.84),p(x-.035,cowl*.68,.84)],'sill');
      face([p(-.93,cowl*.69,.75),p(.93,cowl*.69,.75),p(.85,cowl*.69,.99),p(-.85,cowl*.69,.99)],'paint');
    }
    const wheels = [];
    for(const sx of [-1,1]) for(const sz of [-.63,.65]) {
      wheels.push({x:sx*w*.415,y:.31+(s===2?.045:0),z:sz*l*.5,side:sx,r:.31+(s===2?.045:0),width:s>=3?.25:.21});
    }
    for(const wheel of wheels) {
      activeWheel=wheel;
      const {x,y,z,side,r,width}=wheel, n=20;
      const ends=[x-width/2,x+width/2];
      const circle=(q,s)=>Array.from({length:n},(_,i)=>[q,y+Math.sin(i*TAU/n)*s,z+Math.cos(i*TAU/n)*s]);
      const a=circle(ends[0],r*.95), b=circle(ends[1],r*.95), middleA=circle(x-width*.34,r), middleB=circle(x+width*.34,r);
      for(const [left,right] of [[a,middleA],[middleA,middleB],[middleB,b]]) for(let i=0;i<n;i++) {
        const j=(i+1)%n;face([left[i],left[j],right[j],right[i]],i%4?'rubber':'tread');
      }
      const cap=side>0?ends[1]:ends[0];
      face(circle(cap+side*.002,r*.94),'rubber');
      face(circle(cap+side*.008,r*.685),'metal');
      face(circle(cap+side*.012,r*.588),'grille');
      const cp=(angle,radius,clearance)=>[cap+side*clearance,y+Math.sin(angle)*radius,z+Math.cos(angle)*radius];
      for(let j=0;j<10;j++){
        const a2=TAU*j/10;
        face([cp(a2-.28,r*.21,.014),cp(a2+.32,r*.21,.014),cp(a2+.16,r*.645,.016),cp(a2+.039,r*.645,.016)],'metal');
      }
      face(circle(cap+side*.022,r*.21),'chrome');
    }
    return mesh.map(q=>({...q,normal:unit(cross(subtract(q.points[1],q.points[0]),subtract(q.points[2],q.points[0])))}));
  }

  const meshes = CR?.previewMesh?null:M.MODELS.map(buildMesh);

  function vehicle(c,profile,at,scale,options={}) {
    const view=options.view||[-6,3,-7];
    const forward=unit(view.map(n=>-n)), right=unit(cross(forward,[0,1,0])), up=unit(cross(right,forward));
    const camera=3.8;
    const project=point=>{
      const rp=options.roadProjection;
      if(rp){
        const p=[point[0],point[1]+point[0]*rp.slope[0]+point[2]*rp.slope[1],point[2]];
        const depth=dot(p,rp.forward),zoom=scale*rp.depth/Math.max(1.18,rp.depth+depth);
        return [at[0]+dot(p,rp.right)*zoom,at[1]-dot(p,rp.up)*zoom,depth];
      }
      const p=point,depth=dot(p,forward);
      const zoom=scale*camera/(camera+depth*.51);
      return [at[0]+dot(p,right)*zoom,at[1]-dot(p,up)*zoom,depth];
    };
    const body=M.COLORS[profile.color];
    const shadow=options.shadow!==false;
    if(shadow) {
      c.save();c.translate(at[0],at[1]+scale*.17);c.rotate(-view[0]/(Math.abs(view[2])+1)*.25);
      c.scale(1,.31);ellipse(c,0,0,scale*2.15,scale*1.40,radial(c,0,0,scale*2.15,'#070d10e6','#070d1000'));c.restore();
    }
    if(options.detail!==false&&CR?.render(c,profile,at,scale,options))return;
    const base={sill:'#30373a',frontglass:'#395561',sideglass:'#31464e',lamp:'#e4e6d6',tail:'#b93027',
      grille:'#182022',rubber:'#212526',tread:'#2d3334',metal:'#aaaead',chrome:'#d3d9d5',plate:'#b5b6a8',
      trim:'#202c2f',amber:'#c58a53',seam:'#4a504e',fog:'#d9c896'};
    const bodyMesh = CR?.previewMesh?CR.previewMesh(profile.model,profile.upgrades??[]):meshes[profile.model];
    const spin=options.spin??0,steer=options.steer??0;
    const cosSpin=Math.cos(spin),sinSpin=Math.sin(spin),cosSteer=Math.cos(steer),sinSteer=Math.sin(steer);
    const lean=CR?.bodyLean?.(profile,options)||[0,0];
    const faces = bodyMesh.map(face=>{
      const pivot=face.wheel;
      const vectors=pivot&&(spin||steer)?face.points.map(([x,y,z])=>{
        const dy=y-pivot.y,dz=z-pivot.z,dx=x-pivot.x;
        const spunZ=pivot.kind>=3?dz:dz*cosSpin-dy*sinSpin;
        const wheelY=pivot.y+(pivot.kind>=3?dy:dy*cosSpin+dz*sinSpin);
        return project(pivot.z<0?[pivot.x+dx*cosSteer-spunZ*sinSteer,wheelY,pivot.z+dx*sinSteer+spunZ*cosSteer]:
          [x,wheelY,pivot.z+spunZ]);
      }):face.points.map(p=>project(!pivot&&CR?.leanPoint&&(lean[0]||lean[1])?CR.leanPoint(p,lean):p));
      return {face,vectors,depth:vectors.reduce((acc,p)=>acc+p[2],0)/vectors.length};
    }).sort((a,b)=>b.depth-a.depth);
    const visible=(axis)=>axis==='front'?view[2]<-.2:axis==='back'?view[2]>.2:axis==='left'?view[0]<-.35:view[0]>.35;
    const paintReflect=scale>=75&&gradient(c,at[0]-scale,at[1]-scale*1.1,at[0]+scale*.2,at[1]+scale*.36,
      [[0,'#fff1c344'],[.45,'#fbebc61f'],[.59,'#849b9004'],[.82,'#e1de9b1d'],[1,'#111a2449']]);
    for(const {face,vectors} of [...faces.filter(q=>!q.face.axis),...faces.filter(q=>q.face.axis&&visible(q.face.axis))]){
      let brightness=.48+Math.abs(dot(face.normal,light))*.59;
      if(face.material==='paint') brightness += Math.max(0,Math.abs(face.normal[1])-.35)*.24;
      const material=face.material==='paint'?body:base[face.material]||CR?.materialColor?.(face.material)||'#888888';
      const glow=['frontglass','glass'].includes(face.material)?12:face.material==='chrome'?15:face.material==='head'?26:face.material==='tail'?(options.braking??0)*55:0;
      const color=tint(material,brightness,glow);
      c.beginPath();vectors.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();
      c.fillStyle=color;c.fill();
      if(paintReflect&&face.material==='paint'){
        c.fillStyle=paintReflect;c.fill();
      }else if(scale>=75&&['frontglass','sideglass'].includes(face.material)){
        const ys=vectors.map(p=>p[1]), low=Math.min(...ys), high=Math.max(...ys);
        c.fillStyle=gradient(c,0,low,0,Math.max(low+1,high),[[0,'#c4dddb76'],[.22,'#f3ede612'],[.46,'#304b4d00'],[1,'#131d2444']]);c.fill();
      }
      if(face.material==='paint'&&!face.axis){c.strokeStyle=color;c.lineWidth=.55;c.stroke();}
    }
    if(!CR?.previewMesh&&profile.upgrades?.includes('aero')&&M.MODELS[profile.model].shape<3){
      const z=M.MODELS[profile.model].size[1]*.43;
      const flare=[[-.8,1.02,z-.10],[.8,1.02,z-.10],[.85,1.04,z+.26],[-.85,1.04,z+.26]].map(project);
      poly(c,flare,tint(body,.69));
    }
  }

  function studio(c,state,profile,showroom=false,angle='front') {
    rect(c,0,0,VW,VH,gradient(c,0,0,VW,VH,[[0,'#1f3739'],[.47,'#162629'],[1,'#11191d']]));
    poly(c,[[0,398],[960,392],[960,540],[0,540]],gradient(c,0,344,0,540,[[0,'#3b4544'],[.6,'#293133'],[1,'#1a2427']]));
    poly(c,[[0,0],[211,0],[211,319],[0,404]],'#172627');
    poly(c,[[211,0],[960,0],[960,391],[211,319]],gradient(c,0,30,960,300,[[0,'#283f40'],[.67,'#233839'],[1,'#18292d']]));
    D.grain(c,'concrete',0,0,VW,VH,.54);
    rect(c,0,12,960,14,'#151e23');
    for(let i=0;i<5;i++){
      const beam=249+i*152;
      poly(c,[[beam,13],[beam+17,13],[beam+6,63],[beam-6,64]],'#4d595654');
      line(c,beam-2,15,beam-14,58,'#6a797553',3);
    }
    round(c,386,28,338,11,4,'#1c272a','#687875');
    round(c,397,31,317,4,2,'#d3e2be');
    ellipse(c,550,48,287,100,radial(c,550,40,261,'#e1edab20','#e1edab00'));
    for(let i=0;i<10;i++){
      const x=213+i*84;
      line(c,x,0,x,318+(x-213)*.1,'#0e1c21a7',2);
      line(c,x+2,0,x+2,318+(x-213)*.1,'#bac3b01d');
    }
    for(let i=-5;i<10;i++)line(c,510+i*27,326,510+i*168,560,'#88999122',1);
    for(const y of [373,391,420,460,516])line(c,0,y,960,y,'#b3c0ae1c');
    for(let i=0;i<8;i++){
      const x=71+i*26;
      poly(c,[[x,418],[x+11,418],[x+32,491],[x+22,491]],'#d2b66630');
    }
    for(let i=0;i<120;i++){
      const x=(i*163+i*i*17)%960,y=357+(33*i+i*i*8)%184;
      rect(c,x,y,4+i%9,1,i%3?'#09151a55':'#93a09023');
    }
    for(let i=0;i<6;i++){
      const x=316+i*80,y=68;
      round(c,x,y,72,83,2,'#172a30','#516363');
      rect(c,x+4,y+4,64,75,gradient(c,x,y,x+62,y+80,[[0,'#a4b9b8'],[.43,'#738e8c'],[1,'#405e61']]));
      rect(c,x+34,y+4,4,75,'#344e51');
      rect(c,x+4,y+39,64,4,'#344e51');
      poly(c,[[x+5,y+24],[x+40,y+4],[x+63,y+4],[x+5,y+48]],'#dbe7db25');
      for(let j=0;j<7;j++){
        const wx=x+7+j*8, h=8+D.hash(i,j,7)*23;
        rect(c,wx,y+77-h,7,h,'#233f4a35');
      }
    }
    rect(c,310,152,488,6,'#516660');
    poly(c,[[326,155],[773,155],[914,488],[316,483]],gradient(c,490,138,570,520,[[0,'#bdcf9a0f'],[1,'#f8e6ab15']]));
    rect(c,244,203,62,151,'#0e191d');rect(c,252,205,49,139,'#3b5451');
    for(let y=216;y<312;y+=12)line(c,256,y,295,y,'#97a49653',1);
    for(const [x,y,dy] of [[124,207,0],[842,237,17]]) {
      rect(c,x-4,y-15,17,177+dy,'#28302d');
      rect(c,x,y,8,157+dy,'#988662');
      rect(c,x+8,y,4,157+dy,'#5e563f');
      rect(c,x-10,y+152+dy,51,10,'#161f21');
      poly(c,[[x+1,y+152+dy],[x+87,y+126+dy],[x+97,y+133+dy],[x+10,y+159+dy]],'#7d6a4c');
    }
    round(c,695,249,83,82,2,'#593e36','#9e6d56');
    for(let y=258;y<320;y+=13) {
      rect(c,697,y,78,11,'#49362e');
      rect(c,723,y+4,26,2,'#baa692');
    }
    if(state.tools){round(c,726,220,43,29,3,'#151c1c','#6a8f84');rect(c,731,224,33,18,'#8baa8c');}
    if(state.garage){
      rect(c,63,137,123,51,'#293739');
      rect(c,68,142,113,41,'#6e735c');
      lettering(c,state.garage===1?'BÜHNE 02':'MOTORSPORT',124,169,13,'#e5dfc2',800,'center');
    }
    if(state.garage===2){
      rect(c,814,73,109,91,'#152326');rect(c,819,78,99,81,'#719490');
      rect(c,868,79,5,80,'#3a5251');
    }
    round(c,40,139,112,65,4,'#223437','#56665e');
    for(let j=0;j<10;j++)for(let i=0;i<17;i++)ellipse(c,47+i*6,146+j*5.7,.65,.65,'#799189');
    for(let n=0;n<6;n++){
      const x=52+n*16, y=159+(n%2)*8;
      line(c,x,y,x+2,y+22,'#acb8ae',2.4);
      arc(c,x,y,3.8,.1,3.9,'#b7bda8',2);
    }
    for(let i=0;i<28;i++){
      const x=180+D.hash(i,2,7)*628, y=385+D.hash(i,3,7)*147;
      ellipse(c,x,y,2+D.hash(i,5,8)*24,.45+D.hash(i,7,5)*2,'#0c151747');
    }

    c.save();c.translate(501,405);c.scale(1,.28);
    ellipse(c,0,0,369,174,radial(c,-36,0,355,'#dcccad1e','#dbc4a000'));c.restore();
    if(showroom){
      vehicle(c,profile,[409,421],119,{view:[-6.7,2.4,-5.7]});
      D.avatar(c,state.avatar,759,444,1.16);
    }else{
      const views={front:[-6.9,2.7,-6.8],side:[-8.6,2.1,-.28],rear:[-5.8,2.4,6.8]};
      vehicle(c,profile,[509,419],154,{view:views[angle]??views.front,
        livery:profile.model>=3,exposure:1.26});
    }
    poly(c,[[0,510],[960,485],[960,540],[0,540]],gradient(c,0,480,0,540,[[0,'#0e181900'],[1,'#0c1917bf']]));
  }

  const steel = (c,x,y,r) => gradient(c,x-r,y-r,x+r,y+r,[[0,'#273537'],[.24,'#8a9492'],[.43,'#d7dcce'],[.58,'#666e70'],[.82,'#a5ada6'],[1,'#343c3c']]);
  function hex(c,x,y,r,color) {
    poly(c,Array.from({length:6},(_,i)=>[x+Math.cos(TAU*i/6)*r,y+Math.sin(TAU*i/6)*r]),color);
  }
  function rotor(c,x,y,r,fresh=true) {
    ellipse(c,x,y,r+3,r+3,'#161e20');
    ellipse(c,x,y,r,r,fresh?steel(c,x,y,r):gradient(c,x-r,y-r,x+r,y+r,[[0,'#675d52'],[.5,'#a18c72'],[1,'#464845']]));
    for(let i=0;i<8;i++)arc(c,x,y,r*(.66+i*.04),0,TAU,i%2?'#e1e9d54a':'#242d3448',Math.max(1,r*.012));
    ellipse(c,x,y,r*.58,r*.58,'#494c4b');
    arc(c,x,y,r*.585,0,TAU,'#c3c6bd90',Math.max(1,r*.014));
    for(let i=0;i<48;i++){const a=i/48*TAU;line(c,x+Math.cos(a)*r*.585,y+Math.sin(a)*r*.585,x+Math.cos(a+.018)*r*.63,y+Math.sin(a+.018)*r*.63,'#272e31a0',Math.max(.7,r*.009));}
    if(fresh)for(let i=0;i<40;i++){
      const a=i/40*TAU;
      ellipse(c,x+Math.sin(a)*r*.77,y+Math.cos(a)*r*.77,2.4,2.4,'#333839');
      line(c,x+Math.sin(a)*r*.81,y+Math.cos(a)*r*.81,x+Math.sin(a+.07)*r*.93,y+Math.cos(a+.07)*r*.93,'#424e51',1);
    }
    if(!fresh)for(let i=0;i<24;i++){const a=i/24*TAU;ellipse(c,x+Math.sin(a)*r*.60,y+Math.cos(a)*r*.60,r*.024,r*.019,'#a97e4a77');}
    ellipse(c,x,y,r*.31,r*.31,fresh?steel(c,x,y,29):'#70695c');
    ellipse(c,x,y,r*.127,r*.127,'#343c3e');
    for(let i=0;i<6;i++)D.fastener(c,x+Math.sin(i/6*TAU)*r*.39,y+Math.cos(i/6*TAU)*r*.39,Math.max(1.7,r*.041),fresh,i);
  }
  function wheel(c,x,y,r,hue,phase=0,sport=false,brakeFresh=null) {
    ellipse(c,x+8,y+13,r+4,r+4,'#03070965');
    ellipse(c,x,y,r,r,gradient(c,x-r,y-r,x+r,y+r,[[0,'#383d3d'],[.35,'#171c1e'],[.68,'#282d30'],[1,'#0c1012']]));
    for(let i=0;i<74;i++){
      const angle=i/74*TAU;
      const at=(d,a)=>[x+Math.sin(a)*d,y+Math.cos(a)*d];
      const [x1,y1]=at(r*.92,angle),[x2,y2]=at(r*.994,angle+.028);
      line(c,x1,y1,x2,y2,i%3?'#65686439':'#030810db',2.4);
    }
    arc(c,x,y,r*.82,0,TAU,'#4e585a',2);
    ellipse(c,x,y,r*(sport?.82:.70),r*(sport?.82:.70),steel(c,x,y,r));
    ellipse(c,x,y,r*(sport?.77:.64),r*(sport?.77:.64),'#141c20');
    if(brakeFresh!==null)rotor(c,x,y,r*(brakeFresh?.64:.52),brakeFresh);
    const at=(d,a)=>[x+Math.sin(a)*d,y+Math.cos(a)*d];
    const spokes=sport?5:10;
    for(let i=0;i<spokes;i++){const a=i/spokes*TAU+phase;
      if(sport){for(const side of [-1,1])poly(c,[at(r*.20,a-.10),at(r*.75,a+side*.22-.045),at(r*.75,a+side*.22+.045),at(r*.32,a+.08)],hue||'#c6d9dc');}
      else poly(c,[at(r*.22,a-.32),at(r*.64,a-.10),at(r*.65,a+.10),at(r*.28,a+.25)],hue||steel(c,x,y,r));
    }if(sport)arc(c,x,y,r*.805,0,TAU,'#b49a67',2.2);
    ellipse(c,x,y,r*.32,r*.32,'#808a88');
    ellipse(c,x,y,r*.166,r*.166,'#252d30');
  }

  const installed=(assembly,id)=>assembly.parts?.[id]||{present:true,fresh:false};
  function mountedPart(c,assembly,id,x,y,sx=1,sy=sx){
    const p=installed(assembly,id);if(p.present)drawPart(c,id,p.fresh,x,y,sx,sy);
    return p;
  }
  function socket(c,x,y,rx,ry){
    ellipse(c,x+3,y+5,rx+4,ry+4,'#080e13');
    ellipse(c,x,y,rx,ry,gradient(c,x-rx,y-ry,x+rx,y+ry,[[0,'#73868d'],[.25,'#253943'],[.8,'#111c24'],[1,'#70868a']]));
    ellipse(c,x,y,rx*.74,ry*.70,'#101b23');
    for(let i=0;i<4;i++){const a=i/4*TAU+.5;D.fastener(c,x+Math.cos(a)*rx*.86,y+Math.sin(a)*ry*.84,4.7,false,i);}
  }
  function fan(c,x,y,r,fresh=false){
    ellipse(c,x+5,y+7,r+5,r+5,'#080f14ac');
    ellipse(c,x,y,r,r,'#15222a');arc(c,x,y,r-2,0,TAU,'#687a81',3);
    for(let j=0;j<7;j++){
      const a=j/7*TAU,at=(rad,angle)=>[x+rad*Math.cos(angle),y+rad*Math.sin(angle)];
      poly(c,[at(r*.23,a),at(r*.74,a+.17),at(r*.88,a+.57),at(r*.75,a+.75),at(r*.28,a+.40)],fresh?'#6e8991':'#46545a');
    }
    ellipse(c,x,y,r*.25,r*.25,'#829196');ellipse(c,x,y,r*.15,r*.15,'#2b363d');
  }
  function wheelBay(c,profile,stage,drawWheel,boltsNow,assembly,inspection=false){
    const body=M.COLORS[profile.color],front=(stage.corner??0)<2,opposite=(stage.corner??0)%2===1;
    const formula=M.MODELS[profile.model].formula;
    // Outer wing panel and folded inner shell. The rear plane is deliberately dark.
    poly(c,[[30,140],[125,74],[829,74],[930,145],[930,362],[672,403],[614,451],[313,451],[246,395],[30,362]],
      gradient(c,30,74,910,456,[[0,tint(body,.53)],[.18,tint(body,1.14)],[.48,body],[.78,tint(body,.59)],[1,'#192a35']]));
    poly(c,[[244,191],[292,127],[395,101],[584,101],[671,151],[710,279],[654,405],[591,453],[350,453],[277,404],[227,302]],
      gradient(c,270,120,680,451,[[0,'#19272e'],[.43,'#35434a'],[1,'#0c161e']]));
    c.save();c.beginPath();c.ellipse(477,291,211,179,0,0,TAU);c.clip();D.grain(c,'steel',252,110,450,360,.32);c.restore();
    for(let j=0;j<6;j++)arc(c,477,291,185+j*5,Math.PI*1.03,Math.PI*1.96,'#71818b25',2.4);
    for(const [x,y] of [[292,212],[320,145],[629,145],[668,205],[660,382],[288,370]])D.fastener(c,x,y,5,false);
    line(c,35,176,242,170,'#d7e5df75',3);line(c,707,170,924,176,'#d7e5df75',3);
    line(c,52,349,240,359,'#121d24',6);line(c,709,359,921,349,'#121d24',6);
    if(formula){
      rect(c,30,76,900,370,'#202e36');
      poly(c,[[30,132],[246,122],[277,197],[270,383],[30,427]],gradient(c,30,100,277,420,[[0,'#50616b'],[.48,'#252e35'],[1,'#111a21']]));
      D.grain(c,'steel',42,145,194,225,.28);
      for(const [x,y] of [[256,160],[265,340],[256,400]])D.fastener(c,x,y,8,true);
      for(const [y,end] of [[172,248],[385,345]]){tube(c,[[245,y],[376,(y+end)/2],[477,end]],15,'#343c42');tube(c,[[245,y+35],[390,(y+end)/2+22],[477,end]],13,'#454e54');}
      tube(c,[[271,180],[500,231]],13,'#9aa8ad');
      lettering(c,'CARBON-MONOCOQUE · OFFENES FAHRWERK',65,111,12,'#bac8ca',800);
    }
    // Chassis and suspension are behind the wheel, not painted over the hub.
    metalBox(c,295,390,360,35,10,false,'dark');
    tube(c,[[300,413],[390,383],[477,346]],23,'#65757b');
    tube(c,[[645,412],[557,381],[477,346]],20,'#627279');
    for(const [x,y] of [[315,411],[638,410],[477,350]]){ring(c,x,y,16,12,false);D.fastener(c,x,y,7,false);}
    tube(c,[[278,282],[360,282],[427,285]],29,'#7c8b8a');
    for(let j=0;j<7;j++)round(c,356+j*9,265,6,33,3,'#222c32','#69757a');
    tube(c,[[638,352],[591,338],[524,315]],12,'#8e9b9e');
    ring(c,638,352,11,11,false);ring(c,524,315,9,9,false);
    tube(c,[[300,355],[366,344],[545,350],[650,380]],10,'#4e646d');
    socket(c,483,133,30,21);
    metalBox(c,471,302,63,61,9,false);
    tube(c,[[553,244],[535,300],[556,367]],10,'#a2afb0');
    for(const p of [[553,244],[556,367],[508,328]])D.fastener(c,...p,7,false);
    if(installed(assembly,'strut').present){
      c.save();c.translate(500,233);c.rotate(-.11);
      drawPart(c,'strut',installed(assembly,'strut').fresh,0,0,1.45,2.0);c.restore();
    }else{
      socket(c,500,231,25,46);
      tube(c,[[482,134],[471,172]],9,'#66777d');
    }
    tube(c,[[664,147],[645,176],[653,198],[621,220],[586,245]],9,'#53666b');
    for(const xy of [[645,176],[621,220]])hoseClamp(c,...xy,14,.60,false);
    // Knuckle, hub, studs and brake dust shield remain visible after disassembly.
    ellipse(c,477,285,112,112,'#111b24');arc(c,477,285,108,0,TAU,'#526169',4);
    ellipse(c,477,285,70,70,steel(c,477,285,72));
    if(!formula)for(let i=0;i<5;i++){const ang=i*TAU/5;D.fastener(c,477+Math.sin(ang)*51,285-Math.cos(ang)*51,7,false);}
    ring(c,477,285,35,35,false);D.fastener(c,477,285,15,false);
    if(installed(assembly,'rotor').present)drawPart(c,'rotor',installed(assembly,'rotor').fresh,477,285,2.62);
    else{ellipse(c,477,285,54,54,'#798488');ring(c,477,285,25,25,false);for(let i=0;i<5;i++)D.fastener(c,...W.bolts[i],7,false);}
    if(installed(assembly,'pads').present)drawPart(c,'pads',installed(assembly,'pads').fresh,555,271,.56,.83);
    function caliper(x,y,scale){
      c.save();c.translate(x,y);c.scale(scale,scale);
      metalBox(c,-30,-57,61,112,8,false);
      round(c,-29,-56,61,112,16,gradient(c,-30,-57,30,54,[[0,'#a97562'],[.4,'#86594b'],[1,'#503c36']]),'#c58b77');
      round(c,-15,-38,30,76,8,'#25272a');
      for(const yy of [-37,-8,21])round(c,17,yy,12,17,3,'#a57665');
      for(const yy of [-37,37])D.fastener(c,12,yy,6,false);
      c.restore();
    }
    if(assembly.caliper){tube(c,[[586,245],[624,189],[703,140]],7,'#556568');caliper(703,140,.63);}
    else caliper(586,280,1);
    // The fitted tyre correctly occludes the surrounding brake and hub assembly.
    if(drawWheel){
      wheel(c,477,285,156,installed(assembly,'wheel').fresh?'#dce7e6':'#9b9889',0,installed(assembly,'wheel').fresh,installed(assembly,'rotor').fresh);
      if(formula){
        ellipse(c,477,285,49,49,steel(c,477,285,49));ellipse(c,477,285,31,31,'#151e23');
        if(assembly.centerLock){hex(c,477,285,27,'#a8b8bb');hex(c,477,285,18,'#526169');arc(c,477,285,26,0,TAU,'#e1e8e4',2);}
        else ring(c,477,285,17,17,false);
      }else boltsNow.forEach((v,i)=>{if(v)D.fastener(c,...W.bolts[i],10,installed(assembly,'wheel').fresh,i*.7);else{ellipse(c,...W.bolts[i],9,9,'#131d23');arc(c,...W.bolts[i],9,0,TAU,'#b4baa776',1.8);}});
    }else if((inspection&&installed(assembly,'wheel').present)||(stage.kit!=='tires'&&!assembly.carryWheel)){
      wheel(c,774,387,61,installed(assembly,'wheel').fresh?'#d9ebec':'#969382',.12,installed(assembly,'wheel').fresh);
      lettering(c,inspection&&installed(assembly,'wheel').present?'RAD · SCHNITTANSICHT':'ABGENOMMENES RAD',774,461,12,'#bdc9c7',700,'center');
    }
    // Corner-specific hardware remains readable beyond the wheel arch.
    const side=opposite?180:768;
    metalBox(c,side-62,front?184:151,124,front?28:54,7,false,'dark');
    if(front){tube(c,[[side-55,193],[side+55,193]],13,'#93a2a3');}
    else{for(let j=0;j<5;j++)line(c,side-50+j*22,161,side-50+j*22,196,'#77898d',2);}
    round(c,742,291,112,35,7,'#16262e','#718489');lettering(c,front?'VORDERACHSE':'HINTERACHSE',798,313,12,'#b7c8c9',800,'center');
  }

  function tube(c,points,width,color) {
    const draw=(w,col,x=0,y=0)=>{
      c.save();c.translate(x,y);c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.strokeStyle=col;
      c.beginPath();c.moveTo(...points[0]);points.slice(1).forEach(p=>c.lineTo(...p));c.stroke();c.restore();
    };
    draw(width+8,'#0a1114',3,5);draw(width,color);draw(width*.21,'#c5d3c450',-3,-3);
  }

  function engine(c,profile,stage,assembly){
    const body=M.COLORS[profile.color],model=M.MODELS[profile.model];
    const rear=model.engineLayout==='rear'||[1,4,7,8,11].includes(profile.model),formula=model.formula;
    // Service-view cutaway: bodywork lip, inner wings, dark floor, lower
    // mechanical layer, accessories, then upper connections and trim.
    poly(c,[[78,170],[132,76],[825,76],[882,170],[904,362],[841,454],[118,454],[55,362]],
      gradient(c,90,75,865,454,[[0,tint(body,.65)],[.20,tint(body,1.24)],[.56,body],[1,tint(body,.48)]]));
    poly(c,[[158,132],[804,132],[836,208],[810,407],[758,435],[205,435],[145,407],[124,208]],
      gradient(c,130,125,832,434,[[0,'#40535b'],[.26,'#1b2b34'],[.66,'#101c24'],[1,'#263941']]));
    poly(c,[[198,156],[760,156],[790,219],[754,387],[207,387],[170,219]],'#0c151d');
    // Hood / latch view stays tied to the actual existing drag positions.
    if(assembly.hoodOpen===false){
      round(c,175,236,610,175,43,gradient(c,200,220,720,415,[[0,tint(body,1.25)],[.58,body],[1,tint(body,.7)]]),'#c4cbb65a');
      for(const x of [234,708])line(c,x,259,x-3,382,'#dadcc653',2);
      round(c,429,370,102,24,7,'#252e32');return;
    }
    // Raised bonnet and insulation: stay out of working coordinates.
    poly(c,[[190,57],[770,57],[820,105],[140,105]],tint(body,.62));
    round(c,205,64,550,33,10,'#26333b','#758b91');
    for(let i=0;i<7;i++)line(c,245+i*72,69,245+i*72,94,'#50656b',2);
    metalBox(c,181,106,596,25,6,false,'dark');
    for(let j=0;j<16;j++)line(c,211+j*35,112,225+j*35,122,'#83979e',2);
    for(const [x,y] of [[189,162],[762,161],[191,345],[773,364]]){
      socket(c,x,y,32,28);ellipse(c,x,y,19,17,steel(c,x,y,21));D.fastener(c,x,y,9,false);
    }
    for(const x of [148,812]){metalBox(c,x-13,217,26,145,9,false,'dark');for(let j=0;j<5;j++)D.fastener(c,x,230+j*28,4,false);}
    if(rear){
      for(const side of [-1,1]){
        const x=480+side*280;
        poly(c,[[x-24,152],[x+24,152],[x+35,380],[x-35,380]],gradient(c,x-30,150,x+30,380,[[0,'#657780'],[.5,'#2b363c'],[1,'#101b22']]));
        for(let j=0;j<7;j++)D.fastener(c,x,168+j*31,5,true);
        tube(c,[[x,172],[x+side*30,208],[x+side*22,337]],14,'#5b727a');
      }
      lettering(c,formula?'ABGENOMMENE MOTORABDECKUNG · HYBRID-ANTRIEB':'HECK-/MITTELMOTOR · SERVICEABDECKUNG',480,91,11,'#d3dfe1',800,'center');
    }
    // Lower engine sump, gearbox bellhousing, exhaust manifold and chassis crossmember.
    metalBox(c,361,190,228,190,14,false,'dark');
    metalBox(c,418,342,153,49,9,false);
    for(let j=0;j<7;j++)line(c,430+j*19,350,429+j*19,381,'#65727a',3);
    for(let j=0;j<4;j++)tube(c,[[514+j*16,213],[577+j*6,229],[618,274+j*8]],13,'#8c8172');
    poly(c,[[550,194],[624,208],[646,251],[624,276],[578,241]],'#859191');
    for(let j=0;j<7;j++)line(c,558+j*9,205+j*3,582+j*7,237+j*4,'#52616a',2);
    // Engine block and shaped valve cover. The lower cast block has its own depth.
    const coolingView=stage.visual==='cooling';
    const blockY=coolingView?143:151,blockH=coolingView?75:157;
    metalBox(c,379,blockY,196,blockH,14,false);
    round(c,393,blockY+8,170,blockH-15,13,gradient(c,393,blockY,563,blockY+blockH,[[0,'#56646c'],[.28,'#2c363d'],[.7,'#18262e'],[1,'#465962']]),'#9eb0b6');
    for(let j=0;j<10;j++)round(c,404+j*15,blockY+16,7,blockH-33,3,'#647881');
    for(const x of [390,568])for(const y of [blockY+11,blockY+blockH-10])D.fastener(c,x,y,5,false);
    // Different engine banks and their cast covers. The working ports
    // retain their job coordinates so visual and interactive state agree.
    if(rear||[3,5,10].includes(profile.model)){
      const bankH=blockH-18;
      for(const side of [-1,1]){
        const x=477+side*48;
        round(c,x-40,blockY+8,80,bankH,10,gradient(c,x-40,blockY,x+40,blockY+bankH,[[0,'#a4b2b5'],[.28,'#53636b'],[.62,'#303a42'],[1,'#19262d']]),'#71858e');
        for(let j=0;j<4;j++){const y=blockY+17+j*(bankH-23)/4;round(c,x-26,y,52,9,3,'#222e35','#647980');D.fastener(c,x-31,y+4,3,true);D.fastener(c,x+31,y+4,3,true);}
        tube(c,[[x+side*37,blockY+13],[x+side*37,blockY+bankH-4]],5,'#b6ad93');
      }
    }
    if(formula){
      metalBox(c,414,blockY+blockH-8,126,21,6,true,'dark');for(let j=0;j<5;j++)line(c,424+j*23,blockY+blockH-4,424+j*23,blockY+blockH+8,'#d8a154',3);
    }
    // Ignition coils, fuel rail and sensor harness.
    for(let j=0;j<4;j++){
      const x=400+j*39,y=coolingView?199:292;
      metalBox(c,x,y,29,25,4,false,'dark');connector(c,x+14,y+3,false);
    }
    tube(c,[[396,coolingView?210:321],[557,coolingView?210:321]],7,'#9b9c84');
    tube(c,[[410,145],[411,134],[560,134],[585,161]],8,'#354952');
    // Belt, alternator and pulleys, visible below the block.
    for(const [x,y,r] of [[438,365,22],[486,369,27],[529,361,16]])ring(c,x,y,r,r*.75,false);
    tube(c,[[438,344],[486,341],[544,358],[529,377],[486,391],[437,382],[438,344]],8,'#303a3e');
    metalBox(c,390,336,37,44,7,false);for(let j=0;j<4;j++)line(c,397+j*7,341,397+j*7,373,'#5b6d74',2);
    // Airbox mounting recess and intake (each drawn even during other jobs).
    socket(c,268,264,61,54);
    const filter=installed(assembly,'intake');
    if(filter.present)drawPart(c,'intake',filter.fresh,268,253,1.24,1.23);
    for(const [x,y] of [[248,197],[264,328]])D.fastener(c,x,y,5,false);
    const h=installed(assembly,'hose');
    if(h.present){
      tube(c,[[305,245],[345,245],[382,261],[421,265]],h.fresh?32:27,h.fresh?'#367fb0':'#525e60');
      if(!h.fresh)for(let j=0;j<7;j++)line(c,315+j*7,233+(j>4?8:0),315+j*7,257+(j>4?8:0),'#29363b',2);
      else for(let j=0;j<3;j++)line(c,320+j*17,233+j*3,330+j*17,237+j*4,'#85c5ea60',2);
      hoseClamp(c,296,243,37,0,h.fresh);hoseClamp(c,419,265,37,-.13,h.fresh);
    }
    tube(c,[[432,204],[458,204],[463,188],[505,181]],6,'#52656d');
    connector(c,assembly.plug?504:428,assembly.plug?181:221,filter.fresh);
    // Real neighbouring systems: battery, fuse box, coolant and brake fluid.
    metalBox(c,656,126,106,66,8,false,'dark');
    round(c,661,130,96,55,5,'#293a42','#819196');
    for(let j=0;j<5;j++)line(c,671+j*17,150,671+j*17,178,'#61747b',2);
    for(const [x,col,mark] of [[674,'#b6594b','+'],[744,'#405962','−']]){
      round(c,x-9,133,19,16,4,col);D.fastener(c,x,142,4,false);lettering(c,mark,x,161,10,'#e5e9e1',800,'center');
    }
    tube(c,[[674,142],[645,130],[615,129]],8,'#753e37');
    tube(c,[[744,142],[777,207],[782,238]],9,'#202a30');
    metalBox(c,734,292,70,46,6,false,'dark');for(let j=0;j<6;j++)round(c,741+j*9,300,6,17,2,j%2?'#b18c57':'#557a83');
    metalBox(c,596,140,51,55,5,false,'dark');
    round(c,596,140,51,44,12,gradient(c,596,140,647,184,[[0,'#d1ddd0'],[.52,'#b0c1b6'],[1,'#697c76']]),'#bacabc');
    rect(c,602,169,39,12,'#ad9767a6');ellipse(c,619,155,15,12,'#34434a');arc(c,619,155,10,0,TAU,'#9eac9d',2);
    round(c,238,135,58,27,9,'#b5c6b8','#dce3d0');round(c,248,129,32,13,4,'#3f5054');tube(c,[[265,161],[270,180],[240,195]],9,'#53676d');
    // Turbo remains installed outside the turbo job; flange exposed on removal.
    socket(c,591,270,49,42);
    if(installed(assembly,'seal').fresh&&stage.visual==='turbo'&&!installed(assembly,'turbo').present)drawPart(c,'seal',true,591,270,1.1);
    mountedPart(c,assembly,'turbo',591,270,stage.visual==='turbo'?1.28:.97);
    if(!assembly.pressurePipe){tube(c,[[634,278],[670,284],[697,262]],installed(assembly,'turbo').fresh?23:19,installed(assembly,'turbo').fresh?'#5c9db8':'#7a8a8b');hoseClamp(c,696,262,25,.75,installed(assembly,'turbo').fresh);}
    else tube(c,[[757,334],[787,338],[803,315]],19,'#75868c');
    if(!assembly.oilReturn){tube(c,[[595,308],[595,337],[627,360],[663,387]],8,'#829394');hoseClamp(c,595,337,12,0,false);}
    else tube(c,[[637,361],[677,379],[705,365]],8,'#7d8c8d');
    tube(c,[[616,191],[608,219],[614,232]],7,'#a6b0a7');D.fastener(c,616,191,5,false);
    // Oil filter stays mounted and changes during the service job.
    socket(c,581,324,20,18);mountedPart(c,assembly,'motor',581,324,.62,.65);
    ellipse(c,505,193,17,14,'#96846b');ellipse(c,505,193,11,10,'#273238');line(c,498,193,512,193,'#a7b3a5',2);
    // Cooling module is shown at the front for normal work, in a raised
    // service cutaway for cooling work, aligned to the original interaction points.
    const cooling=installed(assembly,'cooling'),cx=480,cy=coolingView?277:414;
    const rx=coolingView?2.45:3.05,ry=coolingView?1.86:.56;
    metalBox(c,336,cy-(coolingView?67:29),288,coolingView?132:51,8,false,'dark');
    fan(c,416,cy,coolingView?45:24,cooling.fresh);fan(c,544,cy,coolingView?45:24,cooling.fresh);
    if(cooling.present){
      drawPart(c,'cooling',cooling.fresh,cx,cy,rx,ry);
      if(coolingView){fan(c,416,cy,40,cooling.fresh);fan(c,544,cy,40,cooling.fresh);}
    }
    if(coolingView){
      if(!assembly.upperHose){tube(c,[[339,219],[326,195],[360,177]],19,'#586b6c');hoseClamp(c,339,219,24,.25,cooling.fresh);}
      else tube(c,[[234,198],[264,185],[297,190]],19,'#586b6c');
      if(!assembly.lowerHose){tube(c,[[597,348],[655,362],[679,327]],19,'#586b6c');hoseClamp(c,597,348,24,0,cooling.fresh);}
      else tube(c,[[655,397],[681,375],[679,327]],19,'#586b6c');
      for(const p of [[371,219],[584,221]])D.fastener(c,...p,6,false);
    }else{
      tube(c,[[351,411],[327,380],[327,332]],17,'#485b61');tube(c,[[612,414],[670,393],[697,345]],17,'#485b61');
      hoseClamp(c,350,411,21,.35,cooling.fresh);hoseClamp(c,612,414,21,-.35,cooling.fresh);
    }
    // Front crash member, latch, fixings, and wiring clips.
    metalBox(c,196,445,568,13,4,false,'dark');
    for(let j=0;j<9;j++)D.fastener(c,222+j*64,451,4,false);
    round(c,439,434,81,20,6,'#42565c','#8c9c9b');
    lettering(c,'SERVICE BAY',80,112,11,'#d3dfde',800);
  }

  function bench(c,stage,profile,assembly){
    const body=M.COLORS[profile.color];
    if(stage.view==='side'||stage.view==='paint'){
      round(c,105,82,750,361,25,'#283840','#687f85');
      for(let j=0;j<8;j++)line(c,110+j*103,94,130+j*99,423,'#9ab2b22e',3);
      rect(c,142,409,676,24,'#0e1920');
      if(stage.view==='side'){
        for(const x of [150,793]){metalBox(c,x,129,29,279,9,false,'dark');round(c,x-12,407,55,19,5,'#596c73');}
        metalBox(c,183,376,593,18,8,false,'dark');
        metalBox(c,405,420,137,19,7,false);poly(c,[[433,420],[479,382],[505,395],[481,435]],'#aa8662');
        ring(c,448,426,12,10,false);ring(c,518,426,12,10,false);
      }
      const upgrades=new Set(profile.upgrades||[]);
      if(installed(assembly,'wheel').fresh)upgrades.add('tires');
      if(installed(assembly,'rotor').fresh)upgrades.add('brakes');
      if(installed(assembly,'wing').fresh||installed(assembly,'splitter').fresh)upgrades.add('aero');
      vehicle(c,{...profile,upgrades:[...upgrades]},[479,314],116,{view:stage.view==='paint'?[6,1.45,-1.4]:[-7,1.2,-1.9]});
      return;
    }
    // Shared cutaway shell, floor recess and folded sill structure.
    poly(c,[[128,168],[188,98],[766,98],[835,168],[826,397],[769,453],[187,453],[133,397]],
      gradient(c,150,100,820,454,[[0,tint(body,.70)],[.37,tint(body,1.07)],[1,tint(body,.52)]]));
    round(c,166,123,630,319,45,gradient(c,170,133,730,421,[[0,'#50636b'],[.27,'#273941'],[.72,'#18252d'],[1,'#33464d']]),'#9aafb0');
    D.grain(c,'steel',191,143,578,276,.15);
    if(stage.view==='interior'){
      // Open roof/cutaway cabin: dashboard, pedals, console, both seats and doors.
      round(c,232,92,496,80,25,gradient(c,230,92,722,172,[[0,'#4d5e66'],[.45,'#283741'],[1,'#17242c']]),'#899aa1');
      round(c,286,105,112,38,10,'#101c25','#667e86');
      for(const x of [313,369]){ring(c,x,124,17,15,true);line(c,x,124,x+8,116,'#d9b473',2);}
      round(c,525,107,122,39,6,'#15252d','#718b94');rect(c,533,113,106,24,'#416879');
      for(let j=0;j<4;j++)line(c,541+j*23,128,554+j*23,128,'#8ec1cb',2);
      ring(c,320,160,40,36,false);tube(c,[[320,160],[320,126]],7,'#7c9196');tube(c,[[320,160],[289,171]],7,'#7c9196');tube(c,[[320,160],[351,171]],7,'#7c9196');round(c,304,147,32,26,7,'#3c4a52','#9aabb0');
      for(const x of [185,737]){metalBox(c,x,186,40,189,8,false,'dark');round(c,x+4,199,32,80,12,'#41535c');round(c,x+8,221,24,8,4,'#a3b6b9');}
      for(const x of [346,535]){metalBox(c,x-8,207,18,143,5,false);for(let j=0;j<8;j++)line(c,x-4,212+j*17,x+5,212+j*17,'#394c55',2);}
      for(const p of [[364,335],[537,337],[339,226],[511,223]])D.fastener(c,...p,7,false);
      if(installed(assembly,'seat').present)mountedPart(c,assembly,'seat',441,270,1.85,1.38);
      else{round(c,366,232,154,89,10,'#18252e','#586d77');for(let j=0;j<3;j++)line(c,377,249+j*25,507,249+j*25,'#6b7b82',3);}
      if(M.MODELS[profile.model].formula){
        poly(c,[[626,182],[736,182],[752,382],[610,382]],'#202a30');
        D.grain(c,'steel',626,200,112,160,.25);
        metalBox(c,645,222,70,88,9,true,'dark');
        for(let j=0;j<6;j++)line(c,652,230+j*11,708,230+j*11,'#79858b',2);
        lettering(c,'HYBRID-ELEKTRONIK',680,329,10,'#cbd7d6',700,'center');
      }else drawPart(c,'seat',false,681,267,1.48,1.43);
      for(const [x,y] of [[346,205],[712,203]]){tube(c,[[x,y],[x-8,246],[x-21,298]],8,'#77858a');round(c,x-28,289,18,19,4,'#444e55');}
      metalBox(c,560,181,60,158,9,false,'dark');round(c,570,194,41,38,6,'#2c3a42','#72868a');ring(c,590,216,12,12,false);cylinder(c,590,239,14,30,false);ellipse(c,590,225,12,10,'#879b9f');round(c,570,270,39,13,5,'#939c97');
      for(const x of [426,475,524]){metalBox(c,x-15,345,29,47,5,false);for(let j=0;j<4;j++)line(c,x-10,352+j*9,x+10,352+j*9,'#465a62',2);}
      if(assembly.seatPlug)connector(c,631,305,false);else{tube(c,[[513,305],[543,326],[565,317]],6,'#576d76');connector(c,513,305,false);}
      // Rear bulkhead, rails, belt buckles and sound insulation.
      metalBox(c,237,411,483,18,7,false,'dark');
      for(let i=0;i<6;i++)D.fastener(c,261+i*85,418,4,false);
    }else if(stage.view==='drive'){
      // Underside shown as a service cutaway, with the selected unit enlarged at
      // the same mounting location used by the original job sequence.
      for(const x of [225,715]){metalBox(c,x-17,155,34,252,11,false,'dark');for(let j=0;j<6;j++)D.fastener(c,x,171+j*40,5,false);}
      metalBox(c,250,156,123,72,8,false,'dark');for(let j=0;j<5;j++)line(c,265+j*21,167,265+j*21,215,'#697b82',2);
      metalBox(c,250,325,123,77,8,false,'dark');for(let j=0;j<5;j++)line(c,265+j*21,336,265+j*21,390,'#697b82',2);
      for(const yy of [182,281,390])tube(c,[[267,yy],[401,yy],[555,yy],[690,yy]],23,'#52666f');
      tube(c,[[659,155],[636,213],[643,280],[671,335],[661,415]],20,'#9aa3a0');
      metalBox(c,638,314,62,81,9,false);
      for(let j=0;j<8;j++)line(c,645+j*6,322,645+j*6,386,'#63757c',2);
      metalBox(c,594,190,43,110,5,false);
      for(let j=0;j<11;j++)line(c,598,198+j*8,631,198+j*8,'#53636b',2);
      // The untouched transmission/differential remains visible on its own axle.
      const id=stage.kit==='gearbox'?'gearbox':'diff',other=id==='gearbox'?'diff':'gearbox';
      mountedPart(c,assembly,other,482,id==='gearbox'?391:166,.95,.72);
      if(!assembly.shaft){tube(c,[[497,179],[490,219],[482,272]],22,'#85979d');ring(c,497,179,15,12,false);}
      else{tube(c,[[621,182],[663,184]],20,'#84999e');ring(c,663,184,14,12,false);}
      tube(c,[[285,281],[403,278],[528,278],[680,284]],17,'#657d83');
      for(const x of [344,608]){ring(c,x,280,21,17,false);for(let j=0;j<4;j++)line(c,x-12+j*8,263,x-12+j*8,297,'#303f46',3);}
      socket(c,482,273,72,61);mountedPart(c,assembly,id,482,273,1.53,1.53);
      for(const p of [[432,241],[510,235],[441,305],[531,309]])D.fastener(c,...p,7,installed(assembly,id).fresh);
      metalBox(c,267,418,426,20,7,false,'dark');
      for(const x of [305,654])ring(c,x,419,24,14,false);
    }else{
      const rear=stage.visual!=='splitter';
      // Body-panel close-up is oriented to the selected end; stock and upgraded
      // aerodynamic parts remain visible in both views.
      round(c,221,169,520,233,46,gradient(c,225,171,732,399,[[0,tint(body,.67)],[.35,tint(body,1.23)],[1,tint(body,.58)]]),'#b2c2bf');
      round(c,272,205,416,78,19,'#2c3e48','#738a93');
      round(c,252,292,456,66,16,'#202e37','#647b84');
      for(const x of [299,661]){round(c,x-45,232,90,24,7,rear?'#9e473a':'#d7e4dc','#a6b9ba');for(let j=0;j<4;j++)line(c,x-34+j*19,239,x-34+j*19,249,rear?'#f09a72':'#ffffff',3);}
      for(let j=0;j<15;j++)line(c,295+j*26,308,295+j*26,343,'#52646b',4);
      if(rear){
        if(assembly.mountCount>0)drawPart(c,'mount',true,356,274,.75);
        if(assembly.mountCount>1)drawPart(c,'mount',true,590,274,.75);
        mountedPart(c,assembly,'wing',473,256,3.2,1.3);
        for(const x of [331,386,564,617])D.fastener(c,x,273,6,assembly.mountCount>0);
        drawPart(c,'splitter',installed(assembly,'splitter').fresh,474,373,2.55,.65);
        for(const x of [357,415,475,535,593])poly(c,[[x-6,372],[x+5,371],[x+10,397],[x-6,397]],'#17232c');
      }else{
        mountedPart(c,assembly,'splitter',474,351,3.3,1.1);
        for(const x of [323,413,527,617])D.fastener(c,x,350,6,installed(assembly,'splitter').fresh);
        // Existing rear wing is visible in the separate upper reference inset.
        round(c,298,107,364,55,8,'#12212a','#6b7f86');
        drawPart(c,'wing',installed(assembly,'wing').fresh,480,127,1.65,.50);
      }
    }
  }

  function drawTool(c,id,x,y,working,progress) {
    c.save();c.translate(x,y);c.rotate(id==='torque'?-.62+Math.sin(progress*8)*.16:-.37);
    const alloy=steel(c,0,0,41);
    if(id==='impact'){
      line(c,-30,2,13,2,alloy,14);
      round(c,10,-16,75,33,8,'#447e74','#8ccbbe');
      round(c,50,9,22,40,6,'#203c3a','#6a9990');
      round(c,42,44,41,17,5,'#243131','#83928a');
      line(c,25,-5,72,-5,'#c1d4b8',2);
      if(working)arc(c,-9,4,13,progress*55,progress*55+3,'#c9eece',2);
    }else if(id==='ratchet'||id==='torque'){
      ellipse(c,0,0,14,14,alloy);ellipse(c,0,0,7,7,'#455451');
      line(c,12,0,104,0,alloy,10);round(c,71,-8,50,16,7,'#39655e','#91a79c');
    }else if(id==='spray'||id==='hose'){
      line(c,2,0,51,0,alloy,8);round(c,34,-8,37,22,5,'#486f6c');
      round(c,40,-30,26,24,6,'#acb8a5');
      if(working)for(let i=0;i<21;i++)ellipse(c,-(i%8)*6-8,(i%7-3)*3,1.4,1.4,'#d7e3c04b');
    }else if(id==='tablet'){
      round(c,-29,-24,67,53,7,'#324845','#93a699');rect(c,-20,-16,48,31,'#b9ce91');
      line(c,-15,3,23,-7,'#345650',2);
    }else if(id==='jack'){
      round(c,-38,0,110,24,7,'#936d52','#c7aa82');line(c,46,3,93,30,'#bac7bb',8);
    }else if(id==='hand'){
      ellipse(c,12,15,16,14,'#536a63');for(let i=0;i<4;i++)round(c,1+i*8,-7,7,26,3,'#728c7f');
    }
    c.restore();
  }

  function metalBox(c,x,y,w,h,depth,fresh=true,kind='metal'){
    const face=kind==='dark'?gradient(c,x,y,x+w,y+h,[[0,'#55646c'],[.35,'#303a43'],[1,'#19232c']]):
      kind==='carbon'?gradient(c,x,y,x+w,y+h,[[0,'#35424c'],[.45,'#17202a'],[1,'#3b4e59']]):
      fresh?gradient(c,x,y,x+w,y+h,[[0,'#edf5f2'],[.23,'#9fb5bd'],[.47,'#dce8e7'],[.72,'#7c909a'],[1,'#bacdd0']]):
      gradient(c,x,y,x+w,y+h,[[0,'#929087'],[.35,'#666960'],[.7,'#8b7e67'],[1,'#454a47']]);
    round(c,x+5,y+depth+5,w,h,6,'#050b10a0');
    poly(c,[[x,y+h],[x+depth,y+h+depth],[x+w+depth,y+h+depth],[x+w,y+h]],fresh?'#455b66':'#514c44');
    poly(c,[[x+w,y],[x+w+depth,y+depth],[x+w+depth,y+h+depth],[x+w,y+h]],fresh?'#647782':'#55594f');
    round(c,x,y,w,h,5,face,fresh?'#d3e2e5':'#a19a82');
    line(c,x+5,y+2,x+w-5,y+2,fresh?'#ffffff8a':'#d7c8a05a',1.5);
    c.save();c.beginPath();c.roundRect(x+1,y+1,w-2,h-2,4);c.clip();D.grain(c,kind==='carbon'?'steel':'steel',x,y,w,h,fresh?.15:.34);c.restore();
  }
  function connector(c,x,y,fresh=true){
    metalBox(c,x-12,y-8,24,16,4,fresh,'dark');
    for(let i=0;i<4;i++)rect(c,x-8+i*5,y-4,2,8,fresh?'#d9b66f':'#9a8059');
    round(c,x-7,y-12,14,6,2,fresh?'#64b5b0':'#686960');
  }
  function ring(c,x,y,rx,ry,fresh=true){
    ellipse(c,x+3,y+4,rx,ry,'#0b151b');
    ellipse(c,x,y,rx,ry,fresh?steel(c,x,y,rx):'#7c7261');
    ellipse(c,x,y,rx*.71,ry*.68,'#151e23');
    ellipse(c,x-1,y-1,rx*.48,ry*.44,'#29383f');
  }
  function hoseClamp(c,x,y,w,angle=0,fresh=true){
    c.save();c.translate(x,y);c.rotate(angle);
    round(c,-4,-w/2,8,w,3,fresh?'#d7e5df':'#8c8d77','#b1b8ab');
    D.fastener(c,1,-w/2+3,3.8,fresh);c.restore();
  }
  function cylinder(c,x,y,w,h,fresh,fill){
    ellipse(c,x+4,y+h/2+6,w/2,h*.12,'#07121999');
    round(c,x-w/2,y-h/2,w,h,w*.14,fill||(fresh?gradient(c,x-w/2,y,x+w/2,y,[[0,'#526976'],[.27,'#dae7e8'],[.47,'#99afb6'],[.79,'#4e6770'],[1,'#8299a0']]):'#777469'),fresh?'#aabfc5':'#929081');
    ellipse(c,x,y-h/2,w/2,w*.16,fresh?'#c3d6d9':'#8b806e');
    ellipse(c,x,y-h/2,w*.32,w*.095,'#28343a');
  }
  function grime(c,x,y,w,h){
    for(let i=0;i<38;i++){
      const dx=D.hash(i,17,3)*w,dy=D.hash(i,41,7)*h;
      ellipse(c,x+dx,y+dy,.8+D.hash(i,11)*2.1,.6+D.hash(i,6)*1.3,i%3?'#ac835031':'#171a1a48');
    }
  }
  function drawPart(c,id,fresh,x=0,y=0,sx=1,sy=sx){
    c.save();c.translate(x,y);c.scale(sx,sy);
    const f=!!fresh,metal=f?'#b9d1da':'#85806e',dark=f?'#25353f':'#4a4941',accent=f?'#48a8c1':'#766b56';
    switch(id){
      case 'wheel':wheel(c,0,0,f?46:43,f?'#dbe9eb':'#8f8b79',f?.08:.18,f);break;
      case 'rotor':rotor(c,0,0,f?47:38,f);break;
      case 'pads':{
        for(const s of [-1,1]){
          c.save();c.translate(s*(f?25:22),0);c.rotate(s*.12);
          const ww=f?35:28,hh=f?63:48;
          metalBox(c,-ww/2,-hh/2,ww,hh,5,f,'dark');
          round(c,-ww/2+3,-hh/2+6,ww-6,hh-12,6,f?'#a87a38':'#74624d');
          round(c,-ww/2+7,-hh/2+11,ww-14,hh-22,5,'#303a40');
          for(const k of f?[-9,9]:[0])line(c,k,-hh*.27,k,hh*.27,'#11191d',2);
          for(const q of [-1,1])round(c,q*ww*.37-4,-hh/2-3,8,7,2,metal);
          c.restore();
        }break;
      }
      case 'strut':{
        const h=f?92:84,r=f?19:15;
        cylinder(c,0,18,f?23:19,57,f,f?'#4487b3':'#66665a');
        cylinder(c,0,-18,10,57,f);
        for(let i=0;i<8;i++){const y=-36+i*8.6;ellipse(c,0,y,r,5,f?'#e7b247':'#6d665c');ellipse(c,0,y-1,r-4,3.1,'#28333a');line(c,-r,y,r,y,f?'#fff0ac88':'#bcb09a55',1.8);}
        ellipse(c,0,-h/2,24,8,metal);ellipse(c,0,-h/2-2,17,5,dark);D.fastener(c,0,-h/2-4,6,f);
        metalBox(c,-12,h/2-5,24,13,3,f);ellipse(c,0,h/2+1,6,5,'#161f25');
        if(f){for(let j=0;j<7;j++)line(c,-12,18+j*3,12,18+j*3,'#cfdfdf',1);round(c,-17,33,34,8,3,'#e1ac38');}
        break;
      }
      case 'intake':{
        if(!f){metalBox(c,-43,-35,83,67,9,false,'dark');for(let j=0;j<9;j++)round(c,-34+j*8,-29,4,50,2,'#77766b');ring(c,42,4,12,15,false);for(const q of [-1,1])D.fastener(c,q*33,-28,4,false);}
        else{
          poly(c,[[-45,-25],[25,-35],[45,-20],[45,20],[25,35],[-45,25]],gradient(c,-45,-35,35,35,[[0,'#a9c5cc'],[.24,'#477b8a'],[.65,'#27515f'],[1,'#182a36']]));
          for(let j=0;j<16;j++){let x=-40+j*4.5,h=25+Math.min(j,10)*.9;line(c,x,-h,x,h,'#bed6db',1.8);line(c,x+2,-h,x+2,h,'#1b3842',1);}
          ring(c,-45,0,8,27,true);ring(c,39,0,15,30,true);ring(c,48,0,13,19,true);hoseClamp(c,39,0,39,0,true);
        }break;
      }
      case 'hose':{
        const p=[[-42,20],[-22,20],[-4,-3],[17,-20],[43,-20]];
        tube(c,p,f?24:20,f?'#347baf':'#62625a');
        if(f)for(let i=0;i<3;i++){line(c,-15+i*8,-12-i*5,-1+i*8,3-i*5,'#a5dbf054',2);}
        else for(let j=0;j<5;j++)line(c,-38+j*4,11,-38+j*4,28,'#393c37',2);
        hoseClamp(c,-37,20,f?27:23,0,f);hoseClamp(c,37,-20,f?27:23,0,f);break;
      }
      case 'turbo':{
        const rad=f?40:32;
        ellipse(c,4,5,rad+8,rad+5,'#071014a8');
        ellipse(c,0,0,rad,rad,gradient(c,-rad,-rad,rad,rad,[[0,f?'#e9f4f4':'#b8a285'],[.38,metal],[.77,f?'#516a75':'#665b48'],[1,metal]]));
        arc(c,0,0,rad*.76,-1.7,4.7,f?'#dcebea':'#8d7f68',rad*.38);
        tube(c,[[rad*.65,rad*.40],[rad*.96,rad*.55],[rad*1.16,rad*.31]],f?21:15,metal);
        ring(c,0,0,rad*.51,rad*.51,f);
        for(let j=0;j<(f?13:8);j++){const ang=j/(f?13:8)*TAU;poly(c,[[Math.cos(ang)*5,Math.sin(ang)*5],[Math.cos(ang+.24)*rad*.36,Math.sin(ang+.24)*rad*.36],[Math.cos(ang+.45)*rad*.32,Math.sin(ang+.45)*rad*.32]],f?'#d8e6e5':'#8d8978');}
        ellipse(c,0,0,5,5,accent);for(let j=0;j<4;j++)D.fastener(c,Math.cos(j*TAU/4+.4)*rad*.85,Math.sin(j*TAU/4+.4)*rad*.85,3.2,f);
        if(f)metalBox(c,-44,-12,13,27,3,true);break;
      }
      case 'seal':{
        const col=f?'#d4c38e':'#8d7050';ellipse(c,0,2,39,32,'#09141a');ellipse(c,0,0,38,31,col);ellipse(c,0,0,25,20,'#1b282e');
        for(const x of [-29,29])for(const y of [-20,20]){ellipse(c,x,y,5,5,'#162027');if(f)arc(c,x,y,6,0,TAU,'#f1e0b1',1);}
        if(!f){line(c,-23,-15,-7,-24,'#4c4134',3);grime(c,-32,-21,64,42);}break;
      }
      case 'cooling':{
        const ww=f?105:88,hh=f?67:54;
        metalBox(c,-ww/2,-hh/2,ww,hh,7,f,f?'metal':'dark');
        round(c,-ww/2+10,-hh/2+7,ww-20,hh-14,3,'#18282f');
        for(let i=0;i<(f?29:19);i++){const x=-ww/2+12+i*(ww-24)/(f?29:19);line(c,x,-hh/2+8,x,hh/2-8,f?'#adc8ce':'#6f756a',1.4);}
        for(let y=-hh/2+10;y<hh/2-7;y+=5)line(c,-ww/2+10,y,ww/2-10,y,'#151f2685',1);
        for(const s of [-1,1])metalBox(c,s*ww/2-(s>0?10:0),-hh/2+2,10,hh-4,3,f,f?'metal':'dark');
        ring(c,-ww/2+9,-hh/2+2,8,5,f);ring(c,ww/2-5,hh/2-6,8,5,f);
        if(f)for(const y of [-1,1])round(c,-ww*.44,y*hh/2-3,ww*.88,5,2,'#6d9cae');
        else grime(c,-ww/2+6,-hh/2+6,ww-12,hh-12);
        break;
      }
      case 'diff':case 'gearbox':{
        const gear=id==='gearbox',ww=gear?(f?103:88):(f?84:70),hh=gear?48:64;
        metalBox(c,-ww/2,-hh/2,ww,hh,9,f);
        for(let i=0;i<(f?9:5);i++){const x=-ww/2+12+i*(ww-22)/(f?9:5);poly(c,[[x,-hh/2+3],[x+4,-hh/2+3],[x+8,hh/2-2],[x+2,hh/2-2]],f?'#d2e0e1':'#76776a');}
        ring(c,-ww/2,0,gear?22:14,gear?25:19,f);ring(c,ww/2+3,0,12,17,f);
        if(!gear){ring(c,0,-hh/2,17,10,f);ring(c,0,hh/2,17,10,f);}
        for(const x of [-ww*.30,ww*.30])for(const y of [-hh*.34,hh*.34])D.fastener(c,x,y,4,f);
        if(f){round(c,-16,-7,31,14,3,'#305769');line(c,-12,-2,11,-2,'#dce8e7',2);}else grime(c,-ww/2+8,-hh/2+8,ww-16,hh-16);
        break;
      }
      case 'seat':{
        const ww=f?76:65;
        poly(c,[[-ww/2,-31],[-ww*.35,-53],[ww*.35,-53],[ww/2,-31],[ww*.42,43],[-ww*.42,43]],f?'#101c24':'#625c50');
        round(c,-ww*.33,-49,ww*.66,52,14,f?gradient(c,-30,-49,30,4,[[0,'#364c5c'],[.55,'#1e2c36'],[1,'#0e171c']]):'#827966',f?'#8aa5ae':'#a3977e');
        poly(c,[[-ww*.35,-9],[-ww*.48,37],[-ww*.32,49],[ww*.32,49],[ww*.48,37],[ww*.35,-9]],f?'#243943':'#7b7160');
        round(c,-ww*.29,5,ww*.58,35,8,f?'#31424c':'#928572');
        for(let j=0;j<5;j++)line(c,-ww*.23,10+j*5,ww*.23,10+j*5,f?'#71909d':'#5f5548',1);
        if(f){for(const x of [-18,18])round(c,x-6,-37,12,17,4,'#10191f','#aec0c5');for(const s of [-1,1]){poly(c,[[s*21,-12],[s*37,-8],[s*33,35],[s*24,23]],'#12232e');line(c,s*23,-12,s*26,23,'#d5654a',2.2);}}
        else round(c,-19,-57,38,17,7,'#8f836d','#aba08b');
        break;
      }
      case 'wing':{
        const ww=f?144:104;
        const p=[[-ww/2,-16],[ww/2-5,-23],[ww/2,6],[-ww/2+4,15]];
        poly(c,p,f?gradient(c,-ww/2,-18,ww/2,12,[[0,'#516675'],[.34,'#1f2c37'],[.7,'#111b24'],[1,'#485c66']]):'#666a63');
        poly(c,[p[3],p[2],[p[2][0],p[2][1]+6],[p[3][0],p[3][1]+6]],'#101b23');
        for(const s of [-1,1]){
          const x=s*ww*.27,foot=f?39:19;poly(c,[[x-5,10],[x+5,9],[x+12,foot],[x-11,foot]],f?metal:'#696e65');metalBox(c,x-13,foot-4,26,6,3,f);
          if(f)poly(c,[[s*ww*.47,-28],[s*ww*.5,-26],[s*ww*.5,19],[s*ww*.47,21]],'#283944');
        }
        if(f){for(let j=-60;j<60;j+=7)line(c,j,-9,j+6,3,'#7896a23c',1);line(c,-65,-13,64,-19,'#9bb2bf',1.8);}
        break;
      }
      case 'splitter':{
        const ww=f?142:108;poly(c,[[-ww/2,-12],[ww/2,-12],[ww/2-7,17],[ww*.28,24],[-ww*.28,24],[-ww/2+7,17]],f?'#273b48':'#65675e');
        poly(c,[[-ww/2,-12],[ww/2,-12],[ww/2,-6],[-ww/2,-6]],f?'#a2b8c2':'#9e9d8b');
        for(let j=-ww*.36;j<ww*.4;j+=13){line(c,j,1,j+6,17,f?'#59727d':'#444b47',1.7);if(f)D.fastener(c,j,-7,2.6,true);}
        break;
      }
      case 'mount':{
        metalBox(c,-30,18,60,11,5,f);poly(c,[[-18,18],[-18,-35],[-5,-35],[-5,5],[22,18]],f?metal:'#716f62');
        if(f){poly(c,[[-12,12],[-12,-20],[10,12]],'#435763');ring(c,-12,-25,6,6,true);}
        for(const x of [-22,22])D.fastener(c,x,23,4,f);break;
      }
      case 'motor':{
        cylinder(c,0,1,f?50:43,f?77:62,f,f?gradient(c,-26,0,26,0,[[0,'#264e60'],[.38,'#5aa1ba'],[.62,'#326b85'],[1,'#193648']]):'#645b48');
        for(let j=0;j<8;j++)line(c,-(f?20:17),-25+j*6,f?20:17,-25+j*6,f?'#c0dbe64f':'#a792625e',1);
        ellipse(c,0,-36,21,7,metal);ellipse(c,0,-36,9,4,'#15262e');
        for(let j=0;j<6;j++)ellipse(c,Math.cos(j*TAU/6)*14,-36+Math.sin(j*TAU/6)*4,2.6,1.4,'#1a2a30');
        if(f)lettering(c,'FILTER',0,7,8,'#e1f4ef',800,'center');
        else grime(c,-17,-24,34,50);break;
      }
      default:metalBox(c,-31,-20,62,40,5,f);break;
    }
    c.restore();
  }

  function partInHand(c,stage,profile,pointer) {
    const id=stage.kitPart||stage.part;
    if(Object.hasOwn(M.PART_LABELS,id)){cachedPart(c,id,stage.newPart,...pointer);return;}
    if(id==='plug'){c.save();c.translate(...pointer);c.scale(1.5,1.5);connector(c,0,0,false);c.restore();return;}
    c.save();c.translate(...pointer);c.rotate(-.08);
    const alloy=stage.newPart?steel(c,0,0,43):gradient(c,-42,-37,43,33,[[0,'#a8977f'],[.41,'#706c59'],[1,'#42443f']]);
    if(stage.kitPart==='pads'){
      for(const sign of [-1,1]){round(c,sign*26-17,-27,34,54,7,stage.newPart?'#c58839':'#65574a','#aeb6ac');round(c,sign*26-12,-20,24,40,4,'#3b454b');line(c,sign*26,-17,sign*26,17,'#171e20',3);}
    }else if(stage.kitPart==='intake'){
      if(stage.newPart){poly(c,[[-45,-25],[23,-34],[43,-17],[43,19],[23,34],[-45,25]],'#367781');for(let x=-37;x<27;x+=6)line(c,x,-25,x,25,'#b4d2d3',2);ellipse(c,43,0,12,22,alloy);}else{round(c,-40,-35,80,70,10,'#454744','#777b72');for(let x=-29;x<32;x+=9)line(c,x,-27,x,27,'#818274',2);}
    }else if(stage.kitPart==='cooling'){
      round(c,-49,-31,98,62,7,stage.newPart?alloy:'#5a625b','#a5b1ad');for(let x=-38;x<40;x+=5)line(c,x,-23,x,23,stage.newPart?'#455b62':'#292e2e',2);round(c,-49,-27,12,54,3,alloy);round(c,37,-27,12,54,3,alloy);
    }else if(stage.kitPart==='diff'||stage.kitPart==='gearbox'){
      const long=stage.kitPart==='gearbox';round(c,-43,-(long?23:34),86,long?46:68,16,alloy,'#9bafa9');ellipse(c,-30,0,17,22,'#202b30');ellipse(c,-30,0,10,14,alloy);for(let x=-10;x<35;x+=9)line(c,x,-20,x,20,stage.newPart?'#7199ab':'#57594e',3);round(c,33,-11,19,22,3,alloy);
    }else if(stage.kitPart==='seal'){
      ellipse(c,0,0,36,29,'#c7a86f');ellipse(c,0,0,23,18,'#243037');for(const x of [-27,27])for(const y of [-18,18])ellipse(c,x,y,4,4,'#243037');
    }else if(stage.kitPart==='mount'){
      poly(c,[[-35,30],[-35,19],[-14,19],[-14,-35],[5,-35],[5,11],[32,19],[32,30]],alloy);D.fastener(c,-25,24,5,true);D.fastener(c,22,24,5,true);
    }else if(['rotor','hub'].includes(stage.part)){
      rotor(c,0,0,42,stage.newPart);
    }else if(stage.visual==='caliper'){
      round(c,-29,-33,55,67,13,'#9b5244','#dd927c');
      round(c,-14,-19,25,40,5,'#4a3530');
    }else if(stage.visual==='strut'||stage.visual==='strut-out'){
      line(c,0,-41,0,48,alloy,15);
      for(let y=-29;y<24;y+=10)arc(c,0,y,16,0,Math.PI,stage.newPart?'#e4b634':'#8b7770',5);if(stage.newPart){round(c,-12,25,24,10,3,'#358bba');}
    }else if(stage.part==='hose'){
      tube(c,[[-37,18],[-18,13],[-5,-12],[24,-25],[43,-24]],22,stage.newPart?'#3e86b4':'#656b5e');
      for(const x of [-33,39])line(c,x,x<0?6:-36,x,x<0?25:-14,'#acb8ae',4);
    }else if(stage.part==='bolt-kit'){
      for(let i=0;i<5;i++)D.fastener(c,-26+i*13,Math.sin(i)*6,6,true,i);
    }else if(stage.part==='motor'){
      round(c,-25,-37,53,68,10,stage.newPart?'#426e75':'#574f40','#94a39c');
      for(let j=0;j<6;j++)line(c,-19,-22+j*6,21,-22+j*6,'#c7cdbc4f',1.5);
      ellipse(c,2,-31,17,5,alloy);
    }else if(stage.visual==='turbo'){
      rotor(c,1,1,stage.newPart?38:29,stage.newPart);arc(c,1,1,25,0,5.6,stage.newPart?'#d7e8ef':'#8b8273',9);tube(c,[[22,15],[38,27]],13,'#6c7776');
    }else if(stage.visual==='seat'||stage.visual==='seat-out'){
      round(c,-28,-39,58,77,16,stage.newPart?'#202934':'#615a4d','#a7b3a5');round(c,-20,-31,42,38,10,stage.newPart?'#ad4436':'#776e5a');if(stage.newPart){round(c,-15,-24,8,12,3,'#141c22');round(c,7,-24,8,12,3,'#141c22');}
      for(let y=13;y<31;y+=6)line(c,-15,y,15,y,'#8f9b90',1);
    }else if(stage.visual==='wing'||stage.visual==='splitter'){
      const wing=stage.visual==='wing';poly(c,[[-68,-12],[71,-16],[65,11],[-66,14]],stage.newPart?'#26323c':'#555956');
      line(c,-61,-6,65,-10,stage.newPart?'#a1bcc3':'#7c9490',2);
      if(wing){for(const x of [-39,39]){poly(c,[[x-5,10],[x+5,10],[x+12,32],[x-11,32]],alloy);round(c,x-13,30,26,6,2,'#616e73');}for(const x of [-65,65])round(c,x-4,-23,8,35,3,'#222c35');}
      else for(let x=-54;x<60;x+=18)line(c,x,4,x+7,-7,'#667d87',1);
    }else if(['open','closed'].includes(stage.visual)){
      round(c,-80,-33,160,63,12,M.COLORS[profile.color],'#dad9c999');
      line(c,-63,12,63,10,'#e7e5cd77',2);
    }else{
      round(c,-32,-20,72,41,9,alloy,'#d0dfce');
      for(let x=-21;x<32;x+=7)line(c,x,-16,x,16,'#64726d88',1);
    }
    c.restore();
  }

  function inventoryObject(c,stage,profile,at,fresh,part){
    if(Object.hasOwn(M.PART_LABELS,part)){cachedPart(c,part,fresh,...at);return;}
    partInHand(c,{...stage,kitPart:part,visual:part,part,newPart:fresh},profile,at);
  }

  const JOB_WIDTH=1200,JOB_HEIGHT=700,JOB_TOP=80;
  const iconCache=new Map(),partCanvasCache=new Map();
  function partCanvas(part,fresh){
    const key=part+':'+!!fresh;
    if(partCanvasCache.has(key))return partCanvasCache.get(key);
    const canvas=document.createElement('canvas');canvas.width=480;canvas.height=360;
    const c=canvas.getContext('2d');c.save();c.translate(240,180);c.scale(3,3);
    if(Object.hasOwn(M.PART_LABELS,part))drawPart(c,part,fresh);
    else partInHand(c,{kitPart:part,visual:part,part,newPart:fresh},{color:0},[0,0]);
    c.restore();partCanvasCache.set(key,canvas);return canvas;
  }
  function cachedPart(c,part,fresh,x=0,y=0){
    c.drawImage(partCanvas(part,fresh),x-80,y-60,160,120);
  }
  function partIcon(part,fresh){
    const key='part:'+part+':'+!!fresh;
    if(!iconCache.has(key))iconCache.set(key,partCanvas(part,fresh).toDataURL());
    return iconCache.get(key);
  }
  function toolIcon(id){
    const key='tool:'+id;if(iconCache.has(key))return iconCache.get(key);
    const canvas=document.createElement('canvas');canvas.width=156;canvas.height=104;
    const c=canvas.getContext('2d');c.translate(76,51);
    if(id==='torque'||id==='ratchet'){c.scale(.93,.93);drawTool(c,id,-40,18,false,0);}
    else if(id==='impact'){c.scale(1.0,1.0);drawTool(c,id,-20,-8,false,0);}
    else if(id==='jack'){c.scale(.86,.86);drawTool(c,id,-20,-7,false,0);}
    else if(id==='pry'){c.rotate(-.53);line(c,-58,0,45,0,'#a4b9ba',9);round(c,28,-7,31,14,6,'#446f71');}
    else if(id==='hand'){c.scale(1.5,1.5);drawTool(c,id,-13,-5,false,0);}
    else drawTool(c,id,id==='tablet'?0:-25,0,false,0);
    const url=canvas.toDataURL();iconCache.set(key,url);return url;
  }
  function wrapPartLabel(c,label,x,y,maxWidth,color,size=12){
    c.font='700 '+size+'px system-ui,sans-serif';
    const words=label.split(' '),rows=[];let row='';
    for(const word of words){
      const combined=row?row+' '+word:word;
      if(row&&c.measureText(combined).width>maxWidth){rows.push(row);row=word;}else row=combined;
    }
    if(row)rows.push(row);
    rows.slice(0,3).forEach((value,i)=>{
      c.font='700 '+size+'px system-ui,sans-serif';
      c.textAlign='center';c.fillStyle=color;c.fillText(value,x,y+i*(size+1),maxWidth);
    });
  }
  function inventoryHud(c,data){
    const {profile,stage,bins,pointer}=data;
    const layout=data.layout||W.jobLayout(1200,540);
    if(layout.id==='narrow'){inventoryNarrow(c,data,layout);return;}
    const slots=[['new',W.NEW_SLOT,bins?.stock,'NEUTEILE','#9ee4c4'],['old',W.OLD_SLOT,bins?.old,'ALTTEILE','#f5bd8a']];
    round(c,961,0,236,540,12,'#111d26e8','#52646b');
    for(const [type,spot,counts,heading,color] of slots){
      const fresh=type==='new',active=stage.transfer===type;
      const total=Object.values(counts||{}).reduce((sum,n)=>sum+n,0);
      const top=fresh?7:254;
      lettering(c,heading,975,top+18,18,color,850);
      lettering(c,total+'×',1183,top+18,15,color,750,'right');
      line(c,975,top+26,1184,top+26,'#72878c66',1);
      const ordered=Object.keys(counts||{}).filter(id=>counts[id]>0);
      if(active){const id=stage.kitPart;const index=ordered.indexOf(id);if(index>=0)ordered.splice(index,1);ordered.unshift(id);}
      if(!ordered.length)ordered.push(null);
      ordered.slice(0,4).forEach((part,i)=>{
        const x=spot[0]+(i%2)*116,y=spot[1]+Math.floor(i/2)*105;
        const selected=active&&i===0,count=part?(counts?.[part]||0):0;
        round(c,x-53,y-54,106,100,8,selected?(fresh?'#25473e':'#51392d'):'#202c36',selected?color:'#53606b');
        if(part&&count&&!(pointer&&selected&&fresh)){
          c.save();c.translate(x,y-14);c.scale(.54,.54);inventoryObject(c,{kitPart:part},profile,[0,0],fresh,part);c.restore();
        }else if(selected&&!fresh){
          c.setLineDash([5,4]);round(c,x-23,y-31,46,38,5,'#4e392e',color);c.setLineDash([]);
          lettering(c,'+',x,y-4,25,color,750,'center');
        }else if(!count)lettering(c,'–',x,y-6,23,'#809097',700,'center');
        if(part){round(c,x+22,y-49,27,19,5,'#101d23','#697a7a');lettering(c,count+'×',x+35,y-35,12,color,800,'center');}
        wrapPartLabel(c,part?(M.PART_LABELS[part]?.[fresh?1:0]||part):(fresh?'Leer':'Leer'),x,y+9,98,'#e1e6e5');
        if(selected&&!fresh&&!count)lettering(c,'ABLEGEN',x,y+43,10,color,800,'center');
      });
    }
    const installed=Object.values(bins?.installed||{}).reduce((sum,n)=>sum+n,0);
    if(installed)lettering(c,installed+'× bereits montiert',975,530,12,'#a1c9b8',700);
  }
  function inventoryNarrow(c,data,layout){
    const {profile,stage,bins,pointer}=data;
    const slots=[['new',bins?.stock,'NEUTEILE','#9ee4c4'],['old',bins?.old,'ALTTEILE','#f5bd8a']];
    for(const [type,counts,heading,color] of slots){
      const fresh=type==='new',active=stage.transfer===type,base=fresh?0:480;
      const total=Object.values(counts||{}).reduce((sum,n)=>sum+n,0);
      round(c,base+3,544,474,382,10,'#15222bef','#52646b');
      lettering(c,heading,base+16,582,30,color,850);lettering(c,total+'×',base+464,582,27,color,750,'right');
      const ordered=Object.keys(counts||{}).filter(id=>counts[id]>0);
      if(active){const id=stage.kitPart,index=ordered.indexOf(id);if(index>=0)ordered.splice(index,1);ordered.unshift(id);}
      if(!ordered.length)ordered.push(null);
      W.inventoryCards(layout,type,ordered.length).forEach(({x,y,width:cardW,height:cardH},i)=>{
        const part=ordered[i],selected=active&&i===0,count=part?(counts?.[part]||0):0;
        round(c,x-cardW/2,y-cardH/2,cardW,cardH,8,selected?(fresh?'#25473e':'#51392d'):'#202c36',selected?color:'#53606b');
        if(part&&count&&!(pointer&&selected&&fresh)){
          c.save();c.translate(x,y-20);c.scale(1.0,1.0);inventoryObject(c,{kitPart:part},profile,[0,0],fresh,part);c.restore();
        }else if(selected&&!fresh){
          c.setLineDash([6,4]);round(c,x-38,y-53,76,58,6,'#4e392e',color);c.setLineDash([]);
          lettering(c,'+',x,y-8,43,color,750,'center');
        }else lettering(c,'–',x,y-12,32,'#809097',700,'center');
        if(part){round(c,x+cardW/2-55,y-cardH/2+5,49,32,5,'#101d23','#697a7a');lettering(c,count+'×',x+cardW/2-30,y-cardH/2+29,25,color,800,'center');}
        wrapPartLabel(c,part?(M.PART_LABELS[part]?.[fresh?1:0]||part):'Leer',x,y+30,cardW-12,'#e1e6e5',26);
        if(selected&&!fresh&&!count)lettering(c,'ABLEGEN',x,y+70,21,color,800,'center');
      });
    }
  }
  function transition(c,data){
    const t=M.clamp(data.elapsed/data.seconds,0,1);
    const from=data.from??0,to=data.to;
    const positions=[[315,159],[642,159],[315,369],[642,369]];
    const a=positions[from],b=positions[to];
    rect(c,0,0,VW,VH,gradient(c,0,0,0,VH,[[0,'#18292b'],[1,'#40504b']]));
    D.grain(c,'concrete',0,0,VW,VH,.76);
    round(c,277,100,402,335,19,'#293b39','#819085');
    for(let i=0;i<9;i++){
      line(c,303+i*45,102,303+i*45,433,'#9da7992c',1);
    }
    vehicle(c,data.profile,[477,270],75,{view:[0,7,.015],shadow:false});
    for(let i=0;i<positions.length;i++){
      const [x,y]=positions[i];
      arc(c,x,y,23,0,TAU,i===to?'#afdabc':'#aab7a263',i===to?4:2);
      if(i===to)ellipse(c,x,y,12+Math.sin(t*5)*3,12+Math.sin(t*5)*3,'#a4d3b480');
    }
    let mid;
    if(from%2!==to%2)mid=[477,Math.min(a[1],b[1])-58];
    else mid=[a[0]+(a[0]<477?-57:57),(a[1]+b[1])/2];
    const mix=(p,q,n)=>[p[0]+(q[0]-p[0])*n,p[1]+(q[1]-p[1])*n];
    const fromStep=mix(a,mid,t),toStep=mix(mid,b,t);
    const p=mix(fromStep,toStep,t);
    D.avatar(c,data.avatar,p[0],p[1]+28,.37,t*9*Math.PI);
  }

  let lastWorkshopScene=null;
  function workshopScene(c,data){
    const {profile,stage,assembly,drawWheel,boltsNow,job}=data;
    const inspect=!!data.inspectParts&&!data.pointer;
    const sceneStage=inspect&&stage.view==='engine'&&stage.visual==='cooling'?{...stage,visual:'intake'}:stage;
    const key=JSON.stringify([profile,sceneStage.view,sceneStage.visual,stage.corner,stage.kit,assembly,drawWheel,boltsNow,job.paint,job.id,inspect]);
    if(!lastWorkshopScene||lastWorkshopScene.key!==key){
      const canvas=document.createElement('canvas');canvas.width=1440;canvas.height=810;
      const ctx=canvas.getContext('2d');ctx.scale(1.5,1.5);
      rect(ctx,0,0,VW,VH,gradient(ctx,0,30,900,520,[[0,'#314651'],[.53,'#1e303a'],[1,'#111f28']]));
      for(let i=0;i<23;i++)line(ctx,i*46,48,i*46,457,'#91aaa215');
      rect(ctx,0,443,960,97,gradient(ctx,0,443,0,540,[[0,'#33444a'],[1,'#15232b']]));
      D.grain(ctx,'concrete',0,0,VW,VH,.28);
      if(stage.view==='wheel')wheelBay(ctx,profile,stage,drawWheel&&!inspect,boltsNow,assembly,inspect);
      else if(stage.view==='engine')engine(ctx,profile,sceneStage,assembly);
      else bench(ctx,stage,job.id==='paint'&&stage.visual==='finish'?{...profile,color:job.paint}:profile,assembly);
      lastWorkshopScene={key,canvas};
    }
    c.drawImage(lastWorkshopScene.canvas,0,0,VW,VH);
  }
  function comparisonStrip(c,stage,profile,assembly){
    const id=W.comparisonPart(stage),names=id&&M.PART_LABELS[id];
    if(!names)return;
    const p=installed(assembly,id);
    round(c,9,463,942,70,9,'#0e1c25f2','#687f85');
    for(const [fresh,x,color] of [[false,15,'#e5b184'],[true,330,'#b1e6d3']]){
      round(c,x,468,309,59,7,fresh?'#1e3937':'#392f29',color);
      c.save();c.translate(x+37,497);c.scale(.49,.49);cachedPart(c,id,fresh);c.restore();
      lettering(c,fresh?'NEU / UPGRADE':'ALT / SERIE',x+76,486,12,color,850);
      const name=names[fresh?1:0];
      wrapPartLabel(c,name,x+192,495,222,'#edf3ee',14);
    }
    lettering(c,p.present?(p.fresh?'MONTIERT: UPGRADE':'MONTIERT: SERIE'):'AUSGEBAUT',652,483,14,p.fresh?'#a1e2ca':'#e7d5b6',850);
    wrapPartLabel(c,W.partBenefits[id],800,493,285,'#bacdd0',14);
  }
  function inspectScene(c,data){
    const {stage,assembly}=data,sceneStage=stage.view==='engine'&&stage.visual==='cooling'?{...stage,visual:'intake'}:stage;
    const parts=W.sceneParts(sceneStage).map(([name,point,id])=>stage.view==='wheel'&&id==='wheel'&&installed(assembly,'wheel').present?[name,[774,387],id]:[name,point,id]);
    if(stage.view==='engine'&&assembly.hoodOpen===false){round(c,250,12,460,42,8,'#12242e','#d1be92');lettering(c,'Motorhaube zuerst öffnen',480,40,23,'#f1dfb6',800,'center');return;}
    // Inspection is opt-in. Leader lines and labels stay outside the active
    // components, preserving the normal work view during dragging.
    const placements=parts.map(([name,point,id],i)=>{
      const top=i<Math.ceil(parts.length/2),j=top?i:i-Math.ceil(parts.length/2);
      const column=j%3,row=Math.floor(j/3),x=12+column*313,y=top?8+row*36:464+row*36;
      const state=id?installed(assembly,id):null;
      return {name,point,id,state,x,y,w:302,top};
    });
    c.save();c.globalAlpha=.88;
    for(const item of placements){
      const color=item.state&&!item.state.present?'#c5a180':item.state?.fresh?'#9ae0c6':'#b4c8ce';
      line(c,item.x+151,item.y+(item.top?32:0),...item.point,color,1.2);
      ellipse(c,...item.point,6,6,'#102029');arc(c,...item.point,6,0,TAU,color,2);
    }c.restore();
    for(const item of placements){
      const color=item.state&&!item.state.present?'#e1b58b':item.state?.fresh?'#a5e5ce':'#d1e4e6';
      round(c,item.x,item.y,item.w,32,5,'#10222af3',color);
      const name=item.name+(item.state&&!item.state.present?' · ausgebaut':item.state?.fresh?' · Upgrade':'');
      lettering(c,name,item.x+9,item.y+21,name.length>27?13:16,color,720);
    }
  }
  function work(c,data) {
    const {profile,stage,drawWheel,boltsNow,assembly,pointer,progress,job,inventory,bins}=data;
    workshopScene(c,data);
    if (stage.view==='paint' && ['coat','finish'].includes(stage.visual)) {
      c.save();c.globalAlpha=.18+progress*.27;round(c,238,238,486,103,34,M.COLORS[job.paint]);c.restore();
    }
    inventoryHud(c,data);
    if(!data.inspectParts)comparisonStrip(c,stage,profile,assembly);
    if(data.inspectParts&&!pointer){inspectScene(c,data);return;}
    if(!stage.transfer&&stage.to&&(stage.newPart||stage.oldPart||stage.visual==='wheel-in'||stage.visual==='bolt-kit')){
      const fresh=stage.newPart||stage.visual==='wheel-in'||stage.visual==='bolt-kit',spot=fresh?stage.at:stage.to;
      const ax=M.clamp(spot[0]-60,8,832),ay=M.clamp(spot[1]-59,60,388);
      round(c,ax,ay,120,112,11,'#22353aee','#829b9b');
      if(!pointer||!fresh)inventoryObject(c,stage,profile,spot,fresh,stage.part);
      lettering(c,'ABLAGE',ax+60,ay+103,14,'#d7e3db',750,'center');
    }
    c.setLineDash([7,6]);
    if(stage.to){const edge=p=>p[0]>=960?[p[0]-53,p[1]]:p[1]>=540?[p[0],p[1]-80]:p;line(c,...edge(stage.at),...edge(stage.to),'#f1e2b9bc',2.4);}
    c.setLineDash([]);
    for(const [where,color] of [[stage.at,'#f5d992'],[stage.to,stage.transfer==='old'?'#f5bd8a':'#a8e3cc']]){
      if(!where||stage.transfer&&(where[0]>=960||where[1]>=540))continue;
      ellipse(c,...where,26,26,'#111f2188');
      arc(c,...where,26,0,TAU,color,2.7);
      arc(c,...where,31,-Math.PI/2,-Math.PI/2+TAU*(where===stage.at?progress:.16),color,4);
      if(stage.move==='hold'){
        for(const [dx,dy] of [[14,0],[-14,0],[0,14],[0,-14]])line(c,where[0]+dx,where[1]+dy,where[0]+dx*1.35,where[1]+dy*1.35,color,1.9);
      }
      else {
        const [x,y]=where;
        line(c,x-7,y,x+7,y,color,2);line(c,x,y-7,x,y+7,color,2);
      }
    }
    if(!pointer&&stage.transfer!=='new'){
      const label=stage.label||inventory.fresh;
      const bx=M.clamp(stage.at[0]-165,12,616),by=M.clamp(stage.at[1]-108,54,478);
      const w=M.clamp(label.length*10+26,135,340);
      line(c,bx+w*.64,by+37,stage.at[0],stage.at[1]-26,'#f6d797',2);
      round(c,bx,by,w,38,7,'#102022f5','#ceb482');
      lettering(c,label,bx+10,by+26,label.length>24?16:21,'#f5e5bb',820);
      if(stage.to&&!stage.transfer){
        const [tx,ty]=stage.to;
        const text=stage.transfer==='old'?'ALTTEILE':stage.oldPart?'ABLAGE':'ZIEL';
        round(c,M.clamp(tx-47,5,864),M.clamp(ty-50,10,494),92,23,5,'#132b29f2','#a3ccae');
        lettering(c,text,M.clamp(tx,52,909),M.clamp(ty-33,27,511),14,'#cbe6ce',790,'center');
      }
    }
    if(pointer) {
      if(stage.move==='drag'&&stage.view==='wheel'&&stage.visual.startsWith('wheel')){
        const fresh=stage.transfer==='new'||installed(assembly,'wheel').fresh||profile.upgrades?.includes('tires');
        c.save();c.globalAlpha=.93;wheel(c,...pointer,stage.visual==='wheel-out'?65:60,fresh?'#d7e9dd':'#807a66',0,fresh);c.restore();
      }else if(stage.move==='drag')partInHand(c,stage,profile,pointer);
      else drawTool(c,stage.tool,...pointer,true,progress);
    }
  }

  function cover() {
    if(root.GarageRepublicRoad?.cover)return root.GarageRepublicRoad.cover();
    const canvas=document.createElement('canvas');canvas.width=480;canvas.height=270;
    const ctx=canvas.getContext('2d');ctx.scale(.5,.5);
    const state=M.load();studio(ctx,state,M.spec(M.carOf(state)));return canvas.toDataURL('image/jpeg',.9);
  }

  function showroom(c,card){
    return studio(c,{garage:2,tools:1,avatar:card},{model:card.m,color:card.c,upgrades:[]},true);
  }

  root.GarageRepublicArt={VW,VH,JOB_WIDTH,JOB_HEIGHT,JOB_TOP,partIcon,toolIcon,drawPart,gradient,rect,poly,ellipse,round,line,radial,lettering,vehicle,studio,work,transition,showroom,cover};
})(globalThis);
