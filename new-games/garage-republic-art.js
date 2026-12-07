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
    const project=p=>{
      const depth=dot(p,forward);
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
    for(let i=0;i<29;i++){
      const a=i/29*TAU;
      ellipse(c,x+Math.sin(a)*r*.77,y+Math.cos(a)*r*.77,2.4,2.4,'#333839');
      line(c,x+Math.sin(a)*r*.81,y+Math.cos(a)*r*.81,x+Math.sin(a+.07)*r*.93,y+Math.cos(a+.07)*r*.93,'#424e51',1);
    }
    ellipse(c,x,y,r*.31,r*.31,steel(c,x,y,29));
    ellipse(c,x,y,r*.127,r*.127,'#343c3e');
    for(let i=0;i<6;i++)D.fastener(c,x+Math.sin(i/6*TAU)*r*.39,y+Math.cos(i/6*TAU)*r*.39,Math.max(1.7,r*.041),fresh,i);
  }
  function wheel(c,x,y,r,hue,phase=0,sport=false) {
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
    rotor(c,x,y,r*.601);
    const at=(d,a)=>[x+Math.sin(a)*d,y+Math.cos(a)*d];
    const spokes=sport?5:10;
    for(let i=0;i<spokes;i++){const a=i/spokes*TAU+phase;
      if(sport){for(const side of [-1,1])poly(c,[at(r*.20,a-.10),at(r*.75,a+side*.22-.045),at(r*.75,a+side*.22+.045),at(r*.32,a+.08)],hue||'#c6d9dc');}
      else poly(c,[at(r*.22,a-.32),at(r*.64,a-.10),at(r*.65,a+.10),at(r*.28,a+.25)],hue||steel(c,x,y,r));
    }if(sport)arc(c,x,y,r*.805,0,TAU,'#b49a67',2.2);
    ellipse(c,x,y,r*.32,r*.32,'#808a88');
    ellipse(c,x,y,r*.166,r*.166,'#252d30');
  }

  function wheelBay(c,profile,stage,drawWheel,boltsNow,assembly) {
    const body=M.COLORS[profile.color];
    poly(c,[[0,158],[80,85],[853,82],[960,169],[960,340],[685,368],[617,453],[283,459],[193,367],[0,341]],
      gradient(c,0,81,0,458,[[0,tint(body,.53)],[.25,tint(body,1.23)],[.48,body],[.75,tint(body,.7)],[1,'#192a2d']]));
    line(c,0,189,960,176,'#edefd077',3);
    line(c,10,353,940,343,'#050e11bd',7);
    const front=(stage.corner??0)<2;
    const opposite=(stage.corner??0)%2===1;
    const side=opposite?180:768;
    if(front){
      round(c,side-78,188,140,30,9,'#354346','#8a998e');
      round(c,side-70,191,126,17,5,gradient(c,side-73,191,side+57,208,[[0,'#a8b8b0'],[.56,'#636d69'],[1,'#c4c6a9']]));
      line(c,side-67,202,side+48,200,'#edf0df92',2);
    }else{
      round(c,side-44,153,84,53,8,tint(body,.80),'#e0dbba64');
      line(c,side-6,157,side-6,194,'#ecddc15b',2);
    }
    ellipse(c,477,291,190,181,'#0e191b');
    ellipse(c,477,296,173,165,gradient(c,300,125,630,437,[[0,'#26383c'],[.4,'#151e23'],[1,'#080e10']]));
    if(drawWheel){
      wheel(c,477,285,156,assembly.refitted?'#c2e0d0':null,0,assembly.refitted);
      boltsNow.forEach((v,i)=>{if(v)D.fastener(c,...W.bolts[i],10,assembly.refitted,i*.7);else{
        ellipse(c,...W.bolts[i],9,9,'#131d23');arc(c,...W.bolts[i],9,0,TAU,'#b4baa776',1.8);
      }});
    } else {
      if(stage.visual.startsWith('strut')&&!assembly.strut){
        line(c,489,135,509,329,'#657678',32);
        for(let i=0;i<8;i++)arc(c,492+i*1.5,169+i*17,23,0,Math.PI,i%2?(assembly.strutFresh?'#f7ca55':'#be8375'):(assembly.strutFresh?'#b27619':'#8c4d48'),5);
        round(c,459,119,53,21,5,'#5c6870','#979a8d');
      }
      if(stage.visual==='hub'||assembly.rotor) {
        ellipse(c,477,285,52,52,'#626b69');ellipse(c,477,285,26,26,'#2c3437');
      }else rotor(c,477,285,assembly.rotorFresh?123:104,!!assembly.rotorFresh);
      if(assembly.caliper){
        tube(c,[[556,232],[600,198],[665,167],[695,149]],7,'#3f504f');
        round(c,681,114,49,53,12,'#9b5244','#cf8570');
      }else if(!['hub','strut','strut-out'].includes(stage.visual)) {
        round(c,551,229,64,112,19,'#9b5244','#cf8570');
        [247,276,305].forEach(y=>line(c,563,y,600,y,'#c7816d',5));
      }
      if(stage.kit!=='tires')wheel(c,772,389,60,'#a2b3ad',0,profile.upgrades?.includes('tires'));
      if((stage.visual==='hub'||stage.visual==='rotor')&&!stage.transfer)rotor(c,771,371,56,!!assembly.rotorFresh);
    }
  }

  function tube(c,points,width,color) {
    const draw=(w,col,x=0,y=0)=>{
      c.save();c.translate(x,y);c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.strokeStyle=col;
      c.beginPath();c.moveTo(...points[0]);points.slice(1).forEach(p=>c.lineTo(...p));c.stroke();c.restore();
    };
    draw(width+8,'#0a1114',3,5);draw(width,color);draw(width*.21,'#c5d3c450',-3,-3);
  }

  function engine(c,profile,stage,assembly) {
    const body=M.COLORS[profile.color], y0=stage.visual==='open'?235:84;
    round(c,116,y0,728,363,40,gradient(c,140,100,825,423,[[0,tint(body,.8)],[.49,tint(body,1.1)],[1,tint(body,.48)]]),'#a2aaa075');
    round(c,162,y0+27,637,305,46,'#121c20','#657779');
    if(stage.visual==='open'||stage.visual==='closed'){
      round(c,175,236,610,175,43,gradient(c,200,220,720,415,[[0,tint(body,1.25)],[.58,body],[1,tint(body,.7)]]),'#c4cbb65a');
      for(const x of [234,708])line(c,x,259,x-3,382,'#dadcc653',2);
      round(c,429,370,102,24,7,'#252e32');
      return;
    }
    round(c,385,141,214,220,31,steel(c,490,245,148),'#95a2a3');
    c.save();c.beginPath();c.roundRect(385,141,214,220,31);c.clip();D.grain(c,'steel',385,141,214,220,.61);c.restore();
    round(c,410,154,161,142,24,'#2c3435','#788784');
    for(let i=0;i<9;i++)round(c,429+i*14,166,7,96,3,gradient(c,429+i*14,166,436+i*14,166,
      [[0,'#1b2428'],[.56,'#667470'],[1,'#9b9d8e']]));
    for(let i=0;i<5;i++){
      const x=420+i*32;
      round(c,x,305,26,41,4,'#394441','#717e7e');
      D.fastener(c,x+12,322,6,true,i);
    }
    tube(c,[[526,142],[505,125],[325,131],[288,166]],12,'#47565a');
    tube(c,[[587,169],[681,180],[713,222],[713,363],[663,387]],17,'#48575a');
    tube(c,[[408,295],[367,335],[259,331],[230,278]],12,'#607575');
    for(const [x,y] of [[189,162],[762,161],[191,345],[773,364]]){
      ellipse(c,x,y,25,25,'#1b282b');ellipse(c,x,y,22,22,steel(c,x,y,22));
      for(let i=0;i<3;i++)D.fastener(c,x+Math.sin(i*TAU/3)*14,y+Math.cos(i*TAU/3)*14,4,true,i);
    }
    round(c,663,131,94,58,8,'#2b3636','#758886');
    round(c,673,139,36,13,3,'#593e39','#ac7370');
    round(c,715,139,30,13,3,'#3f504e','#81a29f');
    D.fastener(c,686,143,4.5);D.fastener(c,729,143,4.5);
    if(!assembly.filter){
      if(assembly.filterFresh){
        round(c,211,213,94,75,10,gradient(c,211,217,306,287,[[0,'#a6c4b8'],[.22,'#345e60'],[.65,'#497d75'],[1,'#29393e']]),'#c6d6c6');
        for(let j=0;j<14;j++)line(c,220+j*5.2,223,220+j*5.2,282,j%2?'#253f42':'#bdcfb6',1.8);
      }else{
        round(c,214,205,108,96,12,'#343d3d','#808d89');
        for(let j=0;j<11;j++)rect(c,229+j*7.5,216,3,72,'#80908161');
      }
    }
    if(!assembly.hose){
      tube(c,[[311,248],[361,248],[395,268],[424,267]],31,assembly.filterFresh?'#367aa1':'#4c5758');
      for(let i=0;i<9;i++)line(c,320+i*9,237+(i>4?9:0),320+i*9,261+(i>4?9:0),'#222b2c',2);
      for(const x of [298,417])line(c,x,230+(x>300?24:0),x,264+(x>300?24:0),'#c7cdbc',4);
    }
    ellipse(c,505,193,17,17,'#92846a');
    ellipse(c,505,193,11,11,'#252b2a');
    if(stage.visual==='turbo'&&!assembly.turbo){
      rotor(c,597,270,assembly.turboFresh?64:49,!!assembly.turboFresh);
      arc(c,597,270,37,-.7,5.3,assembly.turboFresh?'#dce4e7':'#9a8d7a',13);
      tube(c,[[633,278],[670,284],[697,260]],23,'#829187');
    }
    if(stage.visual==='cooling'&&!assembly.cooler){
      round(c,351,219,251,127,11,assembly.coolerFresh?steel(c,480,280,130):'#555b58',assembly.coolerFresh?'#d4e5e3':'#858279');
      for(let i=0;i<35;i++)rect(c,363+i*6.4,230,2,104,i%2?'#424f50':'#aeb4ac');
    }
    round(c,731,293,76,45,6,'#152328','#7d8f85');
    rect(c,740,299,58,25,'#53716a');
    line(c,746,314,789,307,'#b6d6ad',2);
  }

  function bench(c,stage,profile,assembly) {
    const body=M.COLORS[profile.color];
    if(stage.view==='side'||stage.view==='paint'){
      round(c,126,97,710,346,26,'#243636','#536a69');
      for(let i=0;i<7;i++)line(c,122+i*120,115,133+i*117,415,'#a7c3bb3d',3);
      rect(c,171,384,600,38,'#0c1619');
      vehicle(c,profile,[479,320],116,{view:stage.view==='paint'?[6,1.45,-1.4]:[-7,1.2,-1.9]});
      if(stage.view==='side'){round(c,399,420,154,35,5,'#9a7354');poly(c,[[431,423],[498,382],[505,401],[479,438]],'#b19a71');}
      return;
    }
    round(c,167,133,630,303,50,gradient(c,170,133,730,390,[[0,'#475a5a'],[.55,'#26383a'],[1,'#172327']]),'#7b8d85');
    if(stage.view==='interior'){
      for(const x of [298,505]) round(c,x,198,62,173,21,'#141d22','#596b6a');
      if(!assembly.seat){
        round(c,357,204,205,124,39,'#535651','#a1b1a3');
        round(c,379,190,178,132,34,'#343f3e','#87978d');
        round(c,393,210,136,90,25,'#252d2f','#626f69');
        for(const y of [231,250,269,288])line(c,408,y,513,y,'#606d62',2);
      }
      if(stage.visual==='pedal'){round(c,451,342,58,47,9,'#b9bda9');for(let y=350;y<380;y+=8)line(c,458,y,501,y,'#343e38',3);}
    } else if(stage.view==='drive'){
      tube(c,[[481,145],[490,219],[478,311],[494,380]],45,'#758886');
      if(!assembly.drive){
        round(c,418,224,137,113,35,steel(c,480,286,95),'#a5ada6');
        for(let i=0;i<5;i++)round(c,428+i*24,243,9,65,4,'#627373');
        for(const [x,y] of [[432,241],[510,235],[441,305],[531,309]])hex(c,x,y,8,'#b2b4a9');
      }
      tube(c,[[285,281],[403,278],[528,278],[680,284]],16,'#516668');
    } else {
      round(c,224,177,518,217,53,gradient(c,225,171,732,399,[[0,tint(body,.71)],[.42,tint(body,1.25)],[1,tint(body,.51)]]),'#97aaa399');
      round(c,253,283,452,70,17,'#253130','#657872');
      tube(c,[[287,262],[337,249],[621,249],[677,268]],22,'#1e2b2f');
      rect(c,333,268,16,36,'#a4aaa2');rect(c,584,268,16,36,'#a4aaa2');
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

  function partInHand(c,stage,profile,pointer) {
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
    if(part.startsWith('wheel')){
      wheel(c,...at,43,fresh?'#d1e5d7':'#6c6a5a',fresh?.02:.14,fresh);
      if(fresh)arc(c,...at,39,2.1,3.8,'#96cbb1',3);
    }else partInHand(c,{...stage,kitPart:part,visual:part,part,newPart:fresh},profile,at);
  }

  const JOB_WIDTH=1200,JOB_HEIGHT=700,JOB_TOP=80;
  const iconCache=new Map();
  function partIcon(part,fresh){
    const key='part:'+part+':'+fresh;
    if(iconCache.has(key))return iconCache.get(key);
    const canvas=document.createElement('canvas');canvas.width=160;canvas.height=120;
    const c=canvas.getContext('2d');c.save();c.translate(80,60);c.scale(1.0,1.0);
    inventoryObject(c,{kitPart:part},{color:0},[0,0],fresh,part);c.restore();
    const url=canvas.toDataURL();iconCache.set(key,url);return url;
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

  function work(c,data) {
    const {profile,stage,drawWheel,boltsNow,assembly,pointer,progress,job,inventory,bins}=data;
    rect(c,0,0,VW,VH,gradient(c,0,30,900,520,[[0,'#243c40'],[.53,'#172b2c'],[1,'#101c22']]));
    for(let i=0;i<23;i++){
      const x=i*46;
      line(c,x,48,x,457,'#91aaa215');
    }
    rect(c,0,443,960,97,gradient(c,0,443,0,540,[[0,'#2c3a3b'],[1,'#162224']]));
    D.grain(c,'concrete',0,0,VW,VH,.48);
    if(stage.view==='wheel')wheelBay(c,profile,stage,drawWheel,boltsNow,assembly);
    else if(stage.view==='engine')engine(c,profile,stage,assembly);
    else bench(c,stage,job.id==='paint'&&stage.visual==='finish'?{...profile,color:job.paint}:profile,assembly);

    if (stage.view==='paint' && ['coat','finish'].includes(stage.visual)) {
      c.save();c.globalAlpha=.18+progress*.27;round(c,238,238,486,103,34,M.COLORS[job.paint]);c.restore();
    }
    inventoryHud(c,data);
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
        c.save();c.globalAlpha=.93;wheel(c,...pointer,stage.visual==='wheel-out'?65:60,stage.visual==='wheel-in'?'#d7e9dd':'#807a66',0,stage.transfer==='new'||stage.kit!=='tires'&&profile.upgrades?.includes('tires'));c.restore();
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

  root.GarageRepublicArt={VW,VH,JOB_WIDTH,JOB_HEIGHT,JOB_TOP,partIcon,toolIcon,gradient,rect,poly,ellipse,round,line,radial,lettering,vehicle,studio,work,transition,showroom,cover};
})(globalThis);
