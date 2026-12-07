(function(root){
  'use strict';
  const M=root.GarageRepublicModel;
  const TAU=Math.PI*2;
  const wheelRadius=index=>variations[M.MODELS[index].design??M.MODELS[index].shape].wheel;
  const smooth=(a,b,t)=>{const s=M.clamp((t-a)/(b-a),0,1);return s*s*(3-2*s);};
  const mix=(a,b,t)=>a+(b-a)*t;
  const add=(a,b)=>a.map((n,i)=>n+b[i]);
  const sub=(a,b)=>a.map((n,i)=>n-b[i]);
  const mul=(a,n)=>a.map(v=>v*n);
  const dot=(a,b)=>a.reduce((n,value,i)=>n+value*b[i],0);
  const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
  const unit=a=>mul(a,1/(Math.hypot(...a)||1));
  const color=hex=>[1,3,5].map(i=>(parseInt(hex.slice(i,i+2),16)/255)**2.18);
  const lighting={
    paint:['#ffffff',.24,.25,0], seam:['#192021',.65,0,0], glass:['#283d4c',.16,.33,0], rubber:['#242829',.85,0,0],
    trim:['#323c40',.39,.14,0], carbon:['#272e36',.34,.27,0], chrome:['#c2cacb',.18,.87,0], alloy:['#9fa9aa',.28,.79,0],
    brake:['#565d5d',.48,.46,0], caliper:['#bb3427',.41,.2,0], black:['#12191e',.67,.04,0],
    head:['#e8edf2',.11,.26,.88], amber:['#c98245',.31,.24,.14], tail:['#a32a27',.22,.44,.45],
    plate:['#ded9bf',.46,.06,0], badge:['#b59d64',.31,.74,0], white:['#d9dacf',.22,.36,0], darkblue:['#263441',.27,.39,0]
  };
  const variations=[
    {width:[.72,.92,.995,1,.95,.94,1,.94,.76],hood:[.46,.50,.53,.55,.57,.60,.59,.56,.47],cabin:[-.54,-.22,.50,.84],pillars:[.13,.53],peak:.995,window:.74,wheel:.323,rim:.70,light:.48},
    {width:[.68,.93,1,.99,.97,.94,1,.95,.71],hood:[.41,.48,.53,.55,.61,.61,.56,.51,.42],cabin:[-.57,-.19,.25,.79],pillars:[.20],peak:.995,window:.71,wheel:.332,rim:.73,light:.46},
    {width:[.75,.94,1.01,1.04,.98,1,1.06,1.02,.77],hood:[.48,.55,.57,.60,.62,.62,.60,.57,.47],cabin:[-.52,-.30,.51,.87],pillars:[.07,.47],peak:1.04,window:.76,wheel:.357,rim:.67,light:.51},
    {width:[.73,.97,1.01,1,.91,.97,1.035,1,.77],hood:[.39,.45,.52,.56,.60,.58,.53,.48,.39],cabin:[-.49,-.13,.31,.76],pillars:[.21],peak:.995,window:.68,wheel:.350,rim:.77,light:.44},
    {width:[.76,.99,1.05,1.02,.89,.97,1.07,1.02,.81],hood:[.34,.42,.49,.50,.54,.50,.46,.41,.33],cabin:[-.50,-.15,.22,.59],pillars:[.26],peak:1.02,window:.58,wheel:.344,rim:.80,light:.41},
    {width:[.77,.96,1,.97,.94,.96,1,.94,.78],hood:[.47,.52,.56,.58,.60,.61,.58,.54,.46],cabin:[-.54,-.27,.39,.69],pillars:[.08,.39],peak:1.00,window:.69,wheel:.345,rim:.74,light:.49},
    {width:[.72,.98,1.03,1,.94,.96,1.02,.98,.69],hood:[.39,.46,.49,.53,.58,.57,.53,.49,.39],cabin:[-.39,-.15,.18,.43],pillars:[],peak:.94,window:.64,wheel:.331,rim:.75,light:.44},
    {width:[.79,.99,1.06,1.01,.90,.96,1.09,1.06,.83],hood:[.32,.40,.48,.54,.57,.54,.50,.44,.34],cabin:[-.56,-.27,.14,.62],pillars:[.20],peak:1.0,window:.59,wheel:.351,rim:.81,light:.38},
    {width:[.85,1.02,1.08,1.0,.85,.97,1.10,1.06,.85],hood:[.30,.37,.45,.48,.52,.49,.45,.37,.29],cabin:[-.53,-.25,.13,.54],pillars:[.16],peak:1.01,window:.53,wheel:.362,rim:.82,light:.34},
    {width:[.80,.99,1.07,1.01,.92,.97,1.08,1.03,.82],hood:[.46,.52,.57,.60,.63,.61,.58,.54,.43],cabin:[-.50,-.29,.31,.78],pillars:[.13],peak:.99,window:.68,wheel:.367,rim:.69,light:.49},
    {width:[.74,.94,1.03,1.01,.92,.98,1.08,1.0,.73],hood:[.39,.45,.48,.54,.56,.58,.52,.49,.39],cabin:[-.30,-.04,.38,.77],pillars:[.29],peak:1.00,window:.65,wheel:.354,rim:.80,light:.41},
    {width:[.79,1.01,1.06,1.04,.85,.94,1.12,1.07,.79],hood:[.29,.36,.43,.48,.49,.48,.45,.39,.29],cabin:[-.62,-.31,.13,.61],pillars:[.11],peak:.99,window:.52,wheel:.366,rim:.85,light:.33}
  ];
  const rings=[-1,-.87,-.68,-.46,-.09,.26,.61,.85,1];
  function curveSample(xs,ys,x){
    let i=xs.length-2;
    for(let n=0;n<xs.length-1;n++)if(x<=xs[n+1]){i=n;break;}
    const v=(x-xs[i])/(xs[i+1]-xs[i]),t=M.clamp(v,0,1);
    const l=ys[Math.max(i-1,0)],m=ys[i],r=ys[i+1],k=ys[Math.min(i+2,ys.length-1)];
    return .5*(2*m+(r-l)*t+(2*l-5*m+4*r-k)*t*t+(3*m-l-3*r+k)*t*t*t);
  }

  function build(model,upgrades=[]){
    const type=model.shape,design=model.design??type,v=variations[design],sport=upgrades.includes('tires'),aero=upgrades.includes('aero'),sportBrake=upgrades.includes('brakes'), [width,length,height]=model.size;
    const half=width*.5, long=length*.5, radius=v.wheel;
    const material=new Map();
    let wheel=[0,0,0,0];
    const batches=key=>{if(!material.has(key))material.set(key,[]);return material.get(key);};
    function triangle(key,a,b,c,na,nb,nc){
      batches(key).push(...a,...na,...wheel,...b,...nb,...wheel,...c,...nc,...wheel);
    }
    function plane(key,points,normal){
      const n=normal||unit(cross(sub(points[1],points[0]),sub(points[2],points[0])));
      for(let j=1;j<points.length-1;j++)triangle(key,points[0],points[j],points[j+1],n,n,n);
    }
    function surface(key,fn,nu,nv,flip=false){
      const data=[];
      for(let i=0;i<=nu;i++){
        const row=[];
        for(let j=0;j<=nv;j++){
          const u=i/nu,vp=j/nv, p=fn(u,vp);
          const du=sub(fn(u+.0008,vp),fn(u-.0008,vp)),dv=sub(fn(u,vp+.0008),fn(u,vp-.0008));
          row.push([p,mul(unit(cross(du,dv)),flip?-1:1)]);
        }
        data.push(row);
      }
      for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){
        const [a,na]=data[i][j],[b,nb]=data[i+1][j],[c,nc]=data[i+1][j+1],[d,nd]=data[i][j+1];
        triangle(key,a,b,c,na,nb,nc);triangle(key,a,c,d,na,nc,nd);
      }
    }
    function box(key,x,y,z,w,h,d){
      const x1=x-w/2,x2=x+w/2,y1=y-h/2,y2=y+h/2,z1=z-d/2,z2=z+d/2;
      for(const [vertices,n]of [
        [[[x1,y1,z1],[x1,y2,z1],[x2,y2,z1],[x2,y1,z1]],[0,0,-1]],
        [[[x1,y1,z2],[x2,y1,z2],[x2,y2,z2],[x1,y2,z2]],[0,0,1]],
        [[[x1,y2,z1],[x1,y2,z2],[x2,y2,z2],[x2,y2,z1]],[0,1,0]],
        [[[x1,y1,z1],[x2,y1,z1],[x2,y1,z2],[x1,y1,z2]],[0,-1,0]],
        [[[x1,y1,z1],[x1,y1,z2],[x1,y2,z2],[x1,y2,z1]],[-1,0,0]],
        [[[x2,y1,z1],[x2,y2,z1],[x2,y2,z2],[x2,y1,z2]],[1,0,0]]
      ])plane(key,vertices,n);
    }
    function molding(key,points,width=.009,n=[0,1,0]){
      for(let i=0;i<points.length-1;i++){
        const from=points[i],to=points[i+1],along=unit(cross(sub(to,from),n)), off=mul(along,width);
        if(Math.hypot(...off)>0)plane(key,[add(from,off),sub(from,off),sub(to,off),add(to,off)],n);
      }
    }
    const p=(x,y,z)=>[x*half,y*height,z*long];
    const wheelZ=[-.628,.648];
    const girth=z=>curveSample(rings,v.width,z)*half;
    function arch(z){
      const r=radius+.048,d=Math.min(...wheelZ.map(center=>Math.abs(center-z)*long));
      const shoulder=.071;
      if(d<r-shoulder)return radius+Math.sqrt(r*r-d*d);
      return mix(radius+Math.sqrt(r*r-(r-shoulder)**2),.22,smooth(r-shoulder,r+.035,d));
    }
    const belt=z=>curveSample(rings,v.hood,z)*height;
    const top=z=>{
      const y=belt(z), opening=arch(z)+.064;
      return (y+opening+Math.hypot(y-opening,.058))*.5;
    };
    function lower(z){return Math.min(top(z)-.062,arch(z));}
    function side(z,t,sgn){
      const h=top(z), bot=lower(z), cent=girth(z), at=bot+(h-bot)*t;
      const rolled=.05*(1-smooth(0,.35,t))+.028*smooth(.59,1,t);
      const profile=(type>=3?.037:.020)*Math.sin(t*Math.PI)*(1-Math.abs(z)*.44);
      const noseShift=.07*smooth(.81,1,Math.abs(z))*(1-smooth(.3,1,t));
      const wheelLift=.023*smooth(.23,.66,bot);
      return [sgn*(cent*(1-rolled)+profile+wheelLift-noseShift),at,z*long];
    }
    function deck(z,q){
      const t=Math.abs(q), edge=top(z), center=side(z,1,1)[0];
      const hood=.054+.012*(type===2)+.025*(type>=3)*smooth(-.95,-.53,z);
      const shoulder=type>=3?t**3.25:t**1.95;
      const fender=.049*Math.exp(-(((t-.87)*5.4)**2))*(1-t)*4*smooth(.28,.65,arch(z));
      const middle=belt(z)+hood*(1-t*t);
      return [q*center,mix(middle,edge,shoulder)+fender,z*long];
    }
    for(const sgn of [-1,1]){
      surface('paint',(u,t)=>side(-1+u*2,t,sgn),105,12,sgn>0);
      surface('carbon',(u,t)=>{
        const z=mix(-.43,.43,u),a=side(z,.055,sgn);
        return [a[0]+sgn*(.007*t),a[1]-.041*(1-t),a[2]];
      },29,3,sgn>0);
    }
    surface('paint',(u,t)=>deck(-1+u*2,2*t-1),105,22,true);
    for(const sgn of [-1,1])for(const end of [-1,1]){
      surface('paint',(u,t)=>{
        const z=end,s=side(z,t,sgn);
        return [s[0]*u,s[1]+(1-u*u)*.059*t,s[2]+end*.030*(1-u*u)*Math.sin(t*Math.PI)];
      },28,18,end*sgn===-1);
    }

    function nose(key,end,points,depth=.038){
      plane(key,points.map(([x,y])=>[x*half,y*height,end*(long+depth)]),[0,0,end]);
    }
    const grille=design===5?.60:design>=7?.32:.42;
    const frontCenter=[[-grille,.235],[grille,.235],[grille+.10,.34],[-grille-.10,.34]];
    nose('trim',-1,frontCenter,.044);
    nose('black',-1,[[-.38,.254],[.38,.254],[.46,.322],[-.46,.322]],.047);
    for(let j=0;j<20;j++){
      const x=-.40+j*.041;
      nose('carbon',-1,[[x,.255],[x+.010,.255],[x+.009,.319],[x-.003,.319]],.051);
    }
    for(let j=0;j<4;j++){
      const y=.256+j*.018;
      nose('trim',-1,[[-.402,y],[.402,y],[.407,y+.004],[-.407,y+.004]],.053);
    }
    nose('carbon',-1,[[-.67,.196],[.67,.196],[.73,.215],[-.73,.215]],.067);
    nose('badge',-1,[[-.034,.374],[.034,.374],[.020,.410],[-.02,.410]],.068);
    nose('plate',1,[[-.219,.263],[.219,.263],[.219,.327],[-.219,.327]],.054);
    nose('trim',1,[[-.60,.202],[.60,.202],[.66,.248],[-.66,.248]],.056);
    for(const sgn of [-1,1]){
      const xIn=type>=3?.47:.42,xOut=type>=3?.82:.74,yTop=Math.min(v.light,v.hood[0]+.021);
      const lamp=[[xIn,.353],[xOut,.338],[xOut-.021,yTop-.010],[xIn+.025,yTop+.004]];
      nose('trim',-1,lamp.map(([x,y])=>[sgn*x,y]),.055);
      nose('head',-1,lamp.map(([x,y],j)=>[sgn*(x+(j===0||j===3?.020:-.022)),y+(j<2?.012:-.012)]),.059);
      const bars=design===11?3:type>=3?2:1;
      for(let j=0;j<bars;j++){
        const y=.36+j*.019;
        nose('chrome',-1,[[xIn+.025,y],[xOut-.03,y-.005],[xOut-.028,y+.0005],[xIn+.025,y+.005]].map(([x,y])=>[sgn*x,y]),.063);
      }
      if(type>=3){
        const lamp=(u,t,y)=>{
          const z=mix(-.961,-.768,u);
          const p=deck(z,sgn*(.53+.24*t+u*.098));
          return [p[0],p[1]+y,p[2]];
        };
        surface('carbon',(u,t)=>lamp(u,t,.0085),17,10,true);
        surface('glass',(u,t)=>lamp(.075+u*.85,.10+t*.81,.012),16,10,true);
        for(let l=0;l<2;l++)surface('head',(u,t)=>lamp(.11+u*.52,.24+l*.36+t*.085,.018),12,2,true);
      }
      nose('amber',-1,[[.68,.359],[.729,.353],[.726,yTop-.022],[.682,yTop-.017]].map(([x,y])=>[x*sgn,y]),.061);
      if(type===2)nose('head',-1,[[.57,.260],[.69,.258],[.696,.304],[.561,.304]].map(([x,y])=>[sgn*x,y]),.053);
      if(type>=3){
        nose('black',-1,[[.534,.235],[.76,.238],[.743,.310],[.564,.299]].map(([x,y])=>[sgn*x,y]),.051);
        for(let k=0;k<4;k++){
          const x=.566+k*.045;
          nose('carbon',-1,[[x,.241],[x+.018,.242],[x+.014,.299],[x-.003,.296]].map(([x,y])=>[sgn*x,y]),.057);
        }
      }
      nose('trim',1,[[.43,.324],[.76,.332],[.742,.433],[.43,.413]].map(([x,y])=>[sgn*x,y]),.049);
      const lines=type>=3?3:2;
      for(let j=0;j<lines;j++){
        const y=.347+j*.018;
        nose('tail',1,[[.445,y],[.735,y+.008],[.729,y+.02],[.445,y+.012]].map(([x,y])=>[sgn*x,y]),.055);
      }
      nose('chrome',1,[[.51,.217],[.63,.219],[.62,.242],[.52,.242]].map(([x,y])=>[sgn*x,y]),.059);
    }

    const [front,frontRoof,rearRoof,back]=v.cabin;
    const sideBase=z=>deck(z,.81)[1]+.013;
    const sideWidth=(z,t)=>{
      const end=(z-front)/(back-front);
      return half*(v.window+Math.sin(Math.PI*M.clamp(end,0,1))*.027-.125*t);
    };
    function cabinHeight(z){
      if(z<=frontRoof)return mix(sideBase(front),height*v.peak,smooth(front-.009,frontRoof+.028,z));
      if(z>=rearRoof)return mix(height*v.peak,sideBase(back),smooth(rearRoof-.026,back+.019,z));
      return height*v.peak+.028*Math.sin((z-frontRoof)/(rearRoof-frontRoof)*Math.PI);
    }
    function cabinTop(z,q){
      const wrap=Math.abs(q), shoulder=cabinHeight(z), skirt=sideBase(z);
      const amount=M.clamp((shoulder-skirt)/(.34*height),0,1);
      const roofWidth=sideWidth(z,amount);
      return [roofWidth*q,shoulder+(1-wrap*wrap)*.041*amount,z*long];
    }
    for(const [a,b,key]of [[front,frontRoof,'glass'],[frontRoof,rearRoof,'paint'],[rearRoof,back,'glass']]){
      surface(key,(u,t)=>cabinTop(mix(a,b,u),2*t-1),31,13,true);
    }
    for(const sgn of [-1,1]){
      surface('glass',(u,t)=>{
        const z=mix(front,back,u), top=cabinTop(z,sgn);
        return [sgn*mix(sideWidth(z,0),Math.abs(top[0]),t),mix(sideBase(z),top[1],t),z*long];
      },42,14,sgn>0);
      const gutter=Array.from({length:36},(_,i)=>add(cabinTop(mix(front,back,i/35),sgn),[sgn*.004,.003,0]));
      molding('trim',gutter,.016,[sgn*.75,.65,0]);
      const trim=Array.from({length:31},(_,i)=>{
        const z=mix(front,back,i/30);
        return [sgn*(sideWidth(z,0)+.006),sideBase(z)+.014,z*long];
      });
      molding('trim',trim,.019,[sgn,0,0]);
      for(const z of [front+.020,back-.032,...v.pillars]){
        const roof=cabinTop(z,sgn),x=sgn*(sideWidth(z,0)+.009), y=sideBase(z);
        plane('trim',[[x,y,z*long],[x,y,(z+.036)*long],add(cabinTop(z+.036,sgn),[sgn*.008,0,0]),add(roof,[sgn*.008,0,0])],[sgn,0,0]);
      }
      for(const q of [-.61,.62]){
        const z=mix(front,back,.51)+q*.25;
        if(z<-.37||z>.32)continue;
        const path=Array.from({length:9},(_,i)=>add(side(z+.042*Math.sin(i/8*Math.PI),.18+.80*i/8,sgn),[sgn*.008,0,0]));
        molding('seam',path,.005,[sgn,0,0]);
      }
      const belt=Array.from({length:53},(_,i)=>add(side(-.89+1.79*i/52,.65,sgn),[sgn*.006,0,0]));
      molding('trim',belt,.004,[sgn,0,0]);
      const d=side(.109,.85,sgn);
      box('trim',d[0]+sgn*.008,d[1],d[2],.013,.028,.14);
      box('chrome',d[0]+sgn*.022,d[1]+.011,d[2],.024,.012,.116);
      const mirror=cabinTop(front+.16,sgn);
      box('trim',sgn*(half*.88),mirror[1]-.10,(front+.13)*long,half*.37,.044,.059);
      box('paint',sgn*(half*1.082),mirror[1]-.075,(front+.138)*long,.13,.073,.15);
      box('glass',sgn*(half*1.082),mirror[1]-.077,(front+.214)*long,.114,.046,.006);
      if(type>=3){
        for(let i=0;i<5;i++){
          const z=.38+i*.055, a=side(z,.67,sgn);
          box('carbon',a[0]+sgn*.009,a[1]+.014,a[2],.015,.035,.046);
        }
      }
      if(type===4){
        for(let i=0;i<6;i++) {
          const z=-.71+i*.05, a=deck(z,sgn*.65);
          box('carbon',a[0],a[1]+.005,a[2],.157,.009,.023);
        }
      }
    }
    for(const z of [front,frontRoof,rearRoof,back]) {
      const strip=Array.from({length:25},(_,i)=>add(cabinTop(z,i/12-1),[0,.003,0]));
      molding('trim',strip,.013,[0,.86,z<0?-.51:.51]);
    }
    const hoodEdges=[-.59,-.41,.41,.59];
    for(const x of hoodEdges) {
      const z=x<0||x>.5?[-.94,-.55]:[.58,.91];
      molding('seam',Array.from({length:26},(_,i)=>add(deck(mix(...z,i/25),x),[0,.004,0])),.003,[0,1,0]);
    }

    if(type>=3||aero){
      const wingHeight=aero?1.12:design===11?1.09:type===4?.99:.83;
      for(const sgn of [-1,1]){
        const footing=deck(.824,sgn*.45);
        const tip=height*wingHeight+.038;
        const base=footing[1]-.011;
        box('carbon',footing[0],(base+tip)*.5,footing[2],.041,tip-base,.10);
      }
      surface('carbon',(u,t)=>{
        const x=(u-.5)*width*.98;
        return [x,height*wingHeight+.056*t+.022*Math.sin(u*Math.PI),long*.76+.33*t];
      },34,8,true);
      for(const sgn of [-1,1])box('paint',sgn*width*.481,height*(wingHeight+.022),long*.847,.029,.114,.36);
    }
    if(type===2)for(const sgn of [-1,1]){
      box('trim',sgn*half*.43,height*(v.peak+.018),.28,.041,.048,1.21);
      box('chrome',sgn*half*.43,height*(v.peak+.062),.28,.022,.021,1.18);
    }

    if(aero){box('carbon',0,height*.19,-long-.075,width*.93,.045,.22);for(const side of [-1,1])box('carbon',side*half*.91,height*.20,0,.115,.065,length*.64);}
    const rimRadius=radius*Math.min(.89,v.rim+(sport?.09:0));
    for(const sgn of [-1,1])for(const z of wheelZ){
      const zc=z*long, wheelWidth=.204+.034*(type>=3), xc=sgn*(half-.099), cy=radius;
      const axial=Array.from({length:10},(_,i)=>i/9);
      const faceX=xc+sgn*(wheelWidth*.534);
      wheel=[xc,cy,zc,z<0?2:1];
      function torus(a,t){
        const radiusV=radius-.040*(1-Math.max(0,Math.sin(t*Math.PI))**.49);
        return [xc+(t-.5)*wheelWidth,cy+Math.sin(a)*radiusV,zc+Math.cos(a)*radiusV];
      }
      surface('rubber',(u,t)=>torus(u*TAU,t),56,12,true);
      for(const w of axial.slice(1,-1)){
        const path=Array.from({length:37},(_,i)=>torus(i/36*TAU,w));
        molding('trim',path,.0015,[sgn,0,0]);
      }
      for(let d=0;d<32;d++){
        const i=d/32*TAU;
        molding('black',[torus(i,.14),torus(i+.016,.31),torus(i+.035,.6),torus(i+.048,.85)],.0024,[sgn,0,0]);
      }
      function annulus(key,x,r1,r2){
        surface(key,(u,t)=>[x,cy+Math.sin(u*TAU)*mix(r1,r2,t),zc+Math.cos(u*TAU)*mix(r1,r2,t)],56,3,sgn===1);
      }
      annulus('rubber',faceX-sgn*.007,rimRadius,radius-.040);
      annulus('chrome',faceX,rimRadius*.936,rimRadius*1.015);
      annulus('black',faceX-sgn*.011,0,rimRadius*.94);
      annulus('brake',faceX-sgn*.008,rimRadius*.35,rimRadius*.83);
      annulus('alloy',faceX+sgn*.004,0,rimRadius*.33);
      for(let j=0;j<16;j++){
        const a=j/16*TAU, y=cy+Math.sin(a)*rimRadius*.68,d=zc+Math.cos(a)*rimRadius*.68;
        plane('trim',Array.from({length:5},(_,i)=>[faceX, y+Math.sin(i/5*TAU)*.009,d+Math.cos(i/5*TAU)*.009]),[sgn,0,0]);
      }
      for(let j=0;j<(sport?5:type>=3?12:10);j++){
        const n=sport?5:type>=3?12:10,a=j/n*TAU;
        const q=(ang,r)=>[faceX+sgn*.008,cy+Math.sin(ang)*rimRadius*r,zc+Math.cos(ang)*rimRadius*r];
        if(sport){for(const side of [-1,1])plane('alloy',[q(a-.12,.24),q(a+.12,.27),q(a+side*.22+.035,.95),q(a+side*.22-.035,.95)],[sgn,0,0]);}
        else plane('alloy',[q(a-.16,.24),q(a+.23,.27),q(a+.075,.95),q(a-.018,.96)],[sgn,0,0]);
        plane('chrome',[q(a+.016,.31),q(a+.060,.37),q(a+.078,.93),q(a+.048,.94)],[sgn,0,0]);
      }
      for(let j=0;j<5;j++){
        const a=j/5*TAU;
        plane('chrome',Array.from({length:6},(_,i)=>[faceX+sgn*.012,cy+Math.sin(a)*rimRadius*.20+Math.sin(i/6*TAU)*.009,
          zc+Math.cos(a)*rimRadius*.20+Math.cos(i/6*TAU)*.009]),[sgn,0,0]);
      }
      wheel=[xc,cy,zc,z<0?4:3];
      box(sportBrake?'amber':'caliper',faceX-sgn*.005,cy+.019,zc+.155,.014,sportBrake?.155:.096,sportBrake?.063:.043);
    }
    return material;
  }

  const VERTEX=`
    attribute vec3 aPos;
    attribute vec3 aNormal;
    attribute vec4 aWheel;
    uniform vec3 uRight, uUp, uForward;
    uniform mediump vec3 uCam;
    uniform float uZoom;
    uniform vec4 uWheelTurn;
    varying mediump vec3 vPos, vNormal;
    vec3 wheelTurn(vec3 p){
      if(aWheel.w<2.5)p.yz=mat2(uWheelTurn.x,-uWheelTurn.y,uWheelTurn.y,uWheelTurn.x)*p.yz;
      if(aWheel.w==2. || aWheel.w==4.)p.xz=mat2(uWheelTurn.z,uWheelTurn.w,-uWheelTurn.w,uWheelTurn.z)*p.xz;
      return p;
    }
    void main() {
      vec3 pos=aWheel.w>0. ? aWheel.xyz+wheelTurn(aPos-aWheel.xyz) : aPos;
      vPos=pos;
      vNormal=aWheel.w>0. ? wheelTurn(aNormal) : aNormal;
      vec3 rel = pos-uCam;
      float z=dot(rel,uForward);
      gl_Position=vec4(vec2(dot(pos,uRight),dot(pos,uUp))*uZoom, 1.012*z-.48, z);
    }
  `;
  const PIXEL=`
    precision mediump float;
    uniform vec3 uBase;
    uniform mediump vec3 uCam;
    uniform float uRough,uMetal,uGlow,uLivery,uExposure;
    varying mediump vec3 vPos,vNormal;
    float soft(float a,float b,float x){return smoothstep(a,b,x);}
    void main() {
      vec3 N=normalize(vNormal);
      vec3 V=normalize(uCam-vPos);
      if(dot(N,V)<-.13)N=-N;
      vec3 L=normalize(vec3(-.69,.86,-.55));
      vec3 F=normalize(vec3(.78,.48,.38));
      float key=max(0.,dot(N,L)),fill=max(0.,dot(N,F));
      float sky=soft(-.2,.9,N.y);
      vec3 base=uBase;
      if(uLivery>0.5){
        float band=1.-soft(.001,.018,abs(abs(vPos.x)-.174)-.043);
        float tops=soft(.42,.85,N.y)*soft(.32,.54,vPos.y);
        base=mix(base,vec3(.69,.75,.70),band*tops*.81);
      }
      vec3 reflection=reflect(-V,N);
      float horizon=1.-soft(.006,.16,abs(reflection.y-.12));
      float softbox=pow(max(0.,dot(reflection,normalize(vec3(-.22,1.,-.43)))),mix(38.,9.,uRough));
      float sidebox=pow(max(0.,dot(reflection,normalize(vec3(.76,.58,.33)))),mix(34.,7.,uRough));
      float radiance=pow(max(0.,dot(reflection,L)),mix(97.,4.,uRough))*.52;
      float fresnel=pow(1.-clamp(dot(N,V),0.,1.),4.);
      vec3 skyColor=mix(vec3(.12,.155,.17),vec3(.37,.52,.60),soft(-.23,.81,reflection.y));
      float occlusion=soft(.10,.74,vPos.y);
      vec3 diffuse=base*(vec3(.13,.16,.17)+vec3(.76,.69,.55)*key+vec3(.25,.36,.41)*fill+sky*.31)*(0.71+occlusion*.29);
      vec3 metalTint=mix(vec3(.68,.77,.83),base*.78+.12,uMetal);
      vec3 clearcoat=metalTint*(softbox*.63+sidebox*.25+radiance+horizon*.09)*(1.-uRough*.72);
      vec3 env=skyColor*(.085+uMetal*.37+fresnel*.14)*(1.-uRough*.73);
      vec3 emissive=base*uGlow*(.72+(1.-fresnel)*.21);
      vec3 outColor=max(vec3(.003),(diffuse+clearcoat+env+emissive)*uExposure);
      outColor=outColor/(.93+outColor*.59);
      gl_FragColor=vec4(pow(outColor,vec3(1./2.19)),1.);
    }
  `;

  let canvas,gl,program,attrib,uni,failed=false;
  const models=[];
  function shader(type,source){
    const s=gl.createShader(type);
    gl.shaderSource(s,source);gl.compileShader(s);
    if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));
    return s;
  }
  function init(){
    if(failed)return false;
    if(gl&&!gl.isContextLost())return true;
    try{
      canvas=document.createElement('canvas');canvas.width=1024;canvas.height=1024;
      gl=canvas.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:true,preserveDrawingBuffer:false});
      if(!gl){failed=true;return false;}
      program=gl.createProgram();
      gl.attachShader(program,shader(gl.VERTEX_SHADER,VERTEX));
      gl.attachShader(program,shader(gl.FRAGMENT_SHADER,PIXEL));gl.linkProgram(program);
      if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
      attrib=['aPos','aNormal','aWheel'].map(name=>gl.getAttribLocation(program,name));
      uni=Object.fromEntries(['uRight','uUp','uForward','uCam','uZoom','uWheelTurn','uBase','uRough','uMetal','uGlow','uLivery','uExposure']
        .map(name=>[name,gl.getUniformLocation(program,name)]));
      gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);gl.clearColor(0,0,0,0);
      models.length=0;
      return true;
    }catch(error){
      console.warn('Garage Republic: detail renderer unavailable',error.message);
      failed=true;
      return false;
    }
  }
  function modelOf(index,upgrades=[]){
    const variant=['tires','brakes','aero'].filter(id=>upgrades.includes(id));
    const cacheKey=index+M.MODELS.length*(['tires','brakes','aero'].reduce((mask,id,i)=>mask+(variant.includes(id)?2**i:0),0));
    if(models[cacheKey])return models[cacheKey];
    const groups=[];
    for(const [key,data] of build(M.MODELS[index],variant)){
      const buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
      gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(data),gl.STATIC_DRAW);
      groups.push({key,buffer,count:data.length/10});
    }
    return models[cacheKey]=groups;
  }
  function render(context,profile,at,scale,options={}){
    if(scale<32||!init())return false;
    const model=modelOf(profile.model,profile.upgrades??[]);
    let visual=options.view||[-6,3,-7];
    if(Math.hypot(visual[0],visual[2])<.001)visual=[0,visual[1],.004];
    const axis=unit(visual), camera=mul(axis,7.14);
    const forward=mul(axis,-1),right=unit(cross(forward,[0,1,0])),up=unit(cross(right,forward));
    gl.useProgram(program);
    gl.viewport(0,0,canvas.width,canvas.height);
    gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
    gl.uniform3fv(uni.uRight,right);gl.uniform3fv(uni.uUp,up);gl.uniform3fv(uni.uForward,forward);gl.uniform3fv(uni.uCam,camera);
    const extent=3.30;
    gl.uniform1f(uni.uZoom,7.14/extent);
    gl.uniform1f(uni.uExposure,options.exposure??1.19);
    const spin=options.spin??0,steer=options.steer??0;
    gl.uniform4f(uni.uWheelTurn,Math.cos(spin),Math.sin(spin),Math.cos(steer),Math.sin(steer));
    for(const location of attrib)gl.enableVertexAttribArray(location);
    for(const {key,buffer,count} of model){
      const [material,rough,metal,glow]=lighting[key];
      gl.uniform3fv(uni.uBase,color(key==='paint'?(options.paint||M.COLORS[profile.color]):material));
      gl.uniform1f(uni.uRough,rough);gl.uniform1f(uni.uMetal,metal);
      gl.uniform1f(uni.uGlow,key==='tail'?glow+(options.braking??0)*1.6:glow);
      gl.uniform1f(uni.uLivery,options.livery&&key==='paint'?1:0);
      gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
      gl.vertexAttribPointer(attrib[0],3,gl.FLOAT,false,40,0);
      gl.vertexAttribPointer(attrib[1],3,gl.FLOAT,false,40,12);
      gl.vertexAttribPointer(attrib[2],4,gl.FLOAT,false,40,24);
      gl.drawArrays(gl.TRIANGLES,0,count);
    }
    context.drawImage(canvas,at[0]-extent*scale,at[1]-extent*scale,2*extent*scale,2*extent*scale);
    return true;
  }
  root.GarageRepublicCarRender={render,wheelRadius};
})(globalThis);
