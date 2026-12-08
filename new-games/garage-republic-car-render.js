(function(root){
  'use strict';
  const M=root.GarageRepublicModel;
  const TAU=Math.PI*2;
  const wheelRadius=index=>blueprint(M.MODELS[index]).wheel;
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
  // Independent body blueprints; dimensions in metres and normalised sections.
  const BODY_BLUEPRINTS={
    'meran-t1':{"kind":"hatch","width":[0.78,0.96,1,0.98,0.98,0.98,1,0.96,0.83],"hood":[0.44,0.48,0.53,0.57,0.6,0.59,0.56,0.54,0.49],"cabin":[-0.5,-0.22,0.65,0.95],"pillars":[0.13,0.52],"peak":0.97,"window":0.84,"taper":0.09,"wheel":0.309,"rim":0.66,"axles":[-0.69,0.65],"track":0.77,"ride":0.15,"tire":[0.185,0.185],"spokes":8,"front":"hatch","rear":"upright","wing":"none","vent":"none","deckCrown":0.018,"open":false,"door":[-0.16,0.27,0.68],"reference":"Volkswagen Polo GTI (2022)","shoulder":[0.69,0.75,0.8,0.83,0.84,0.83,0.81,0.78,0.7],"center":[0.64,0.72,0.76,0.8,0.81,0.8,0.77,0.75,0.7],"gap":0.024,"noseRound":0.12,"tailRound":0.1,"roofCrown":0.036,"cabinFront":0.97,"cabinMiddle":0.99,"cabinBack":0.94,"windSweep":0.045,"lampStyle":"hatch"},
    'talvo-s2':{"kind":"coupe","width":[0.67,0.88,1,0.98,0.91,0.94,1,0.93,0.73],"hood":[0.41,0.47,0.54,0.59,0.59,0.59,0.57,0.5,0.4],"cabin":[-0.43,-0.13,0.22,0.79],"pillars":[0.24],"peak":0.97,"window":0.76,"taper":0.17,"wheel":0.323,"rim":0.74,"axles":[-0.59,0.6],"track":0.81,"ride":0.13,"tire":[0.215,0.235],"spokes":5,"front":"round","rear":"slit","wing":"lip","vent":"gill","deckCrown":0.02,"open":false,"door":[-0.24000000000000002,0.37],"reference":"Alpine A110 S","shoulder":[0.49,0.62,0.75,0.77,0.77,0.77,0.76,0.66,0.54],"center":[0.46,0.57,0.66,0.7,0.72,0.72,0.68,0.61,0.54],"gap":0.023,"noseRound":0.24,"tailRound":0.23,"roofCrown":0.076,"cabinFront":0.84,"cabinMiddle":0.99,"cabinBack":0.63,"windSweep":0.09,"lampStyle":"coupe"},
    'varda-r4':{"kind":"rally-hatch","width":[0.92,1.005,1.012,0.91,0.85,0.89,1.012,1.01,0.92],"hood":[0.46,0.51,0.57,0.61,0.62,0.62,0.62,0.59,0.53],"cabin":[-0.49,-0.23,0.56,0.94],"pillars":[0.08,0.54],"peak":0.965,"window":0.74,"taper":0.1,"wheel":0.336,"rim":0.58,"axles":[-0.68,0.59],"track":0.89,"ride":0.245,"tire":[0.225,0.225],"spokes":15,"front":"rally","rear":"vertical","wing":"wrc","vent":"hood","deckCrown":0.016,"open":false,"door":[-0.3,0.15,0.65],"reference":"Hyundai i20 N Rally1 (2023)","shoulder":[0.74,0.81,0.87,0.88,0.87,0.87,0.88,0.84,0.75],"center":[0.7,0.74,0.79,0.82,0.83,0.83,0.8,0.77,0.73],"gap":0.092,"noseRound":0.1,"tailRound":0.09,"roofCrown":0.042,"cabinFront":0.94,"cabinMiddle":0.99,"cabinBack":0.87,"windSweep":0.055,"lampStyle":"rally","flare":0.083,"travel":0.18,"kit":"box","wingSpan":1.04},
    'orvi-k8':{"kind":"gt-racer","width":[0.78,0.94,1,0.96,0.91,0.95,1,0.97,0.85],"hood":[0.35,0.42,0.52,0.58,0.6,0.6,0.54,0.45,0.36],"cabin":[-0.43,-0.12,0.24,0.89],"pillars":[0.3],"peak":0.96,"window":0.74,"taper":0.19,"wheel":0.34,"rim":0.78,"axles":[-0.56,0.54],"track":0.82,"ride":0.105,"tire":[0.255,0.295],"spokes":10,"front":"round","rear":"slit","wing":"gt","vent":"track","deckCrown":0.014,"open":false,"door":[-0.019999999999999997,0.45],"reference":"Porsche 911 GT3 RS (992)","shoulder":[0.49,0.65,0.79,0.81,0.79,0.79,0.8,0.73,0.6],"center":[0.46,0.53,0.6,0.69,0.74,0.72,0.69,0.67,0.6],"gap":0.022,"noseRound":0.23,"tailRound":0.23,"roofCrown":0.075,"cabinFront":0.82,"cabinMiddle":0.99,"cabinBack":0.55,"windSweep":0.09,"lampStyle":"oval"},
    'ivaro-p1':{"kind":"prototype","width":[0.88,0.97,1,0.95,0.79,0.9,1,0.96,0.88],"hood":[0.26,0.34,0.47,0.45,0.43,0.47,0.49,0.4,0.32],"cabin":[-0.43,-0.2,0.06,0.62],"pillars":[],"peak":0.94,"window":0.51,"taper":0.16,"wheel":0.326,"rim":0.78,"axles":[-0.65,0.63],"track":0.84,"ride":0.085,"tire":[0.255,0.315],"spokes":7,"front":"prototype","rear":"race","wing":"prototype","vent":"pod","deckCrown":0.008,"open":false,"door":[-0.42000000000000004,0.19],"reference":"Porsche 963 LMDh","shoulder":[0.47,0.66,0.75,0.77,0.76,0.76,0.75,0.66,0.47],"center":[0.34,0.4,0.48,0.52,0.52,0.51,0.49,0.43,0.47],"gap":0.018,"noseRound":0.15,"tailRound":0.12,"roofCrown":0.05,"cabinFront":0.75,"cabinMiddle":0.98,"cabinBack":0.44,"windSweep":0.075,"lampStyle":"vertical"},
    'novera-v6':{"kind":"sedan","width":[0.82,0.95,1,0.98,0.96,0.97,1,0.95,0.82],"hood":[0.43,0.48,0.52,0.55,0.57,0.58,0.55,0.52,0.46],"cabin":[-0.41,-0.14,0.36,0.66],"pillars":[0.15,0.42],"peak":0.97,"window":0.79,"taper":0.15,"wheel":0.337,"rim":0.77,"axles":[-0.65,0.63],"track":0.8,"ride":0.135,"tire":[0.235,0.255],"spokes":9,"front":"vertical-grille","rear":"l","wing":"none","vent":"gill","deckCrown":0.022,"open":false,"door":[-0.3,0.12,0.49],"reference":"BMW M3 Competition (G80)","shoulder":[0.72,0.8,0.85,0.87,0.88,0.88,0.86,0.8,0.72],"center":[0.7,0.76,0.8,0.83,0.84,0.84,0.82,0.77,0.72],"gap":0.026,"noseRound":0.12,"tailRound":0.13,"roofCrown":0.042,"cabinFront":0.94,"cabinMiddle":1,"cabinBack":0.84,"windSweep":0.055,"lampStyle":"sedan"},
    'kairo-rs':{"kind":"roadster","width":[0.62,0.87,1,0.94,0.89,0.93,1,0.91,0.68],"hood":[0.32,0.42,0.53,0.56,0.59,0.58,0.51,0.43,0.34],"cabin":[-0.24,0.05,0.33,0.62],"pillars":[],"peak":0.95,"window":0.76,"taper":0.16,"wheel":0.319,"rim":0.76,"axles":[-0.65,0.66],"track":0.79,"ride":0.13,"tire":[0.205,0.235],"spokes":4,"front":"roadster","rear":"oval","wing":"none","vent":"none","deckCrown":0.016,"open":true,"door":[-0.1,0.41000000000000003],"reference":"Mazda MX-5 ND","shoulder":[0.46,0.6,0.75,0.77,0.76,0.76,0.75,0.63,0.52],"center":[0.42,0.51,0.61,0.69,0.73,0.71,0.65,0.57,0.52],"gap":0.025,"noseRound":0.27,"tailRound":0.23,"roofCrown":0.05,"cabinFront":0.88,"cabinMiddle":0.99,"cabinBack":0.75,"windSweep":0.065,"lampStyle":"narrow"},
    'velaris-v12':{"kind":"supercar","width":[0.78,0.96,1,0.97,0.86,0.92,1,0.97,0.84],"hood":[0.29,0.37,0.45,0.51,0.55,0.53,0.5,0.43,0.36],"cabin":[-0.56,-0.3,0.09,0.66],"pillars":[0.1],"peak":0.96,"window":0.67,"taper":0.18,"wheel":0.346,"rim":0.81,"axles":[-0.56,0.56],"track":0.83,"ride":0.1,"tire":[0.255,0.325],"spokes":5,"front":"blade","rear":"hex","wing":"lip","vent":"scoop","deckCrown":0.012,"open":false,"door":[-0.52,0.23],"reference":"Ferrari 296 GTB","shoulder":[0.44,0.63,0.79,0.81,0.77,0.79,0.8,0.69,0.52],"center":[0.38,0.46,0.54,0.64,0.69,0.66,0.59,0.56,0.52],"gap":0.021,"noseRound":0.18,"tailRound":0.19,"roofCrown":0.076,"cabinFront":0.82,"cabinMiddle":0.99,"cabinBack":0.64,"windSweep":0.09,"lampStyle":"blade"},
    'aethon-x':{"kind":"hypercar","width":[0.82,0.96,1,0.95,0.79,0.9,1,0.97,0.84],"hood":[0.25,0.33,0.41,0.47,0.49,0.48,0.46,0.39,0.29],"cabin":[-0.55,-0.26,0.08,0.67],"pillars":[],"peak":0.96,"window":0.6,"taper":0.19,"wheel":0.351,"rim":0.83,"axles":[-0.59,0.57],"track":0.83,"ride":0.085,"tire":[0.275,0.345],"spokes":6,"front":"arrow","rear":"bar","wing":"arch","vent":"tunnel","deckCrown":0.012,"open":false,"door":[-0.47000000000000003,0.19],"reference":"McLaren P1","shoulder":[0.43,0.64,0.8,0.82,0.78,0.8,0.81,0.7,0.51],"center":[0.37,0.44,0.55,0.63,0.66,0.63,0.56,0.54,0.51],"gap":0.019,"noseRound":0.22,"tailRound":0.19,"roofCrown":0.086,"cabinFront":0.79,"cabinMiddle":0.99,"cabinBack":0.52,"windSweep":0.11,"lampStyle":"swept"},
    'bravik-r6':{"kind":"rally-coupe","width":[0.93,1.016,1.022,0.92,0.84,0.91,1.024,1.016,0.93],"hood":[0.45,0.49,0.57,0.6,0.62,0.62,0.59,0.54,0.47],"cabin":[-0.53,-0.25,0.25,0.79],"pillars":[0.17],"peak":0.966,"window":0.73,"taper":0.14,"wheel":0.346,"rim":0.565,"axles":[-0.65,0.6],"track":0.9,"ride":0.235,"tire":[0.235,0.235],"spokes":12,"front":"rally","rear":"blocks","wing":"wrc","vent":"hood","deckCrown":0.014,"open":false,"door":[-0.4,0.3],"reference":"Toyota GR Yaris Rally1 (2025)","shoulder":[0.74,0.81,0.88,0.89,0.87,0.88,0.89,0.83,0.74],"center":[0.7,0.75,0.8,0.82,0.82,0.82,0.79,0.76,0.72],"gap":0.087,"noseRound":0.15,"tailRound":0.12,"roofCrown":0.058,"cabinFront":0.88,"cabinMiddle":0.99,"cabinBack":0.62,"windSweep":0.07,"lampStyle":"rallyCoupe","flare":0.1,"travel":0.16,"kit":"angular","wingSpan":1.05},
    'solis-gt':{"kind":"grand-tourer","width":[0.73,0.92,1,0.97,0.92,0.94,1,0.95,0.76],"hood":[0.39,0.45,0.51,0.56,0.59,0.58,0.53,0.45,0.36],"cabin":[-0.2,0.06,0.37,0.87],"pillars":[0.4],"peak":0.97,"window":0.73,"taper":0.18,"wheel":0.348,"rim":0.8,"axles":[-0.59,0.59],"track":0.82,"ride":0.115,"tire":[0.255,0.305],"spokes":11,"front":"luxury","rear":"crescent","wing":"none","vent":"gill","deckCrown":0.024,"open":false,"door":[0.06,0.54],"reference":"Aston Martin DB12","shoulder":[0.53,0.66,0.79,0.82,0.81,0.82,0.8,0.69,0.55],"center":[0.49,0.57,0.65,0.72,0.77,0.75,0.69,0.61,0.55],"gap":0.022,"noseRound":0.21,"tailRound":0.22,"roofCrown":0.07,"cabinFront":0.82,"cabinMiddle":0.99,"cabinBack":0.56,"windSweep":0.085,"lampStyle":"slim"},
    'obsidian-r':{"kind":"hybrid-hypercar","width":[0.75,0.95,1,0.94,0.78,0.9,1,0.97,0.84],"hood":[0.24,0.32,0.43,0.46,0.46,0.47,0.45,0.39,0.28],"cabin":[-0.49,-0.23,0.08,0.53],"pillars":[],"peak":0.95,"window":0.54,"taper":0.15,"wheel":0.354,"rim":0.83,"axles":[-0.56,0.55],"track":0.84,"ride":0.08,"tire":[0.285,0.355],"spokes":8,"front":"split","rear":"ring","wing":"fin","vent":"tunnel","deckCrown":0.01,"open":false,"door":[-0.36000000000000004,0.15000000000000002],"reference":"Koenigsegg Jesko Attack","shoulder":[0.42,0.64,0.8,0.83,0.8,0.81,0.82,0.7,0.5],"center":[0.35,0.43,0.52,0.6,0.64,0.61,0.56,0.54,0.5],"gap":0.019,"noseRound":0.18,"tailRound":0.13,"roofCrown":0.085,"cabinFront":0.77,"cabinMiddle":0.99,"cabinBack":0.46,"windSweep":0.085,"lampStyle":"angular"},
    'zenith-lmh':{"kind":"prototype","width":[0.89,0.98,1,0.95,0.77,0.94,1,0.96,0.91],"hood":[0.22,0.31,0.43,0.42,0.41,0.46,0.48,0.39,0.29],"cabin":[-0.37,-0.13,0.14,0.56],"pillars":[],"peak":0.94,"window":0.51,"taper":0.16,"wheel":0.346,"rim":0.78,"axles":[-0.62,0.62],"track":0.83,"ride":0.085,"tire":[0.285,0.33],"spokes":9,"front":"prototype","rear":"race","wing":"prototype","vent":"pod","deckCrown":0.008,"open":false,"door":[-0.42000000000000004,0.19],"reference":"Original closed-cockpit endurance prototype","shoulder":[0.49,0.72,0.78,0.79,0.74,0.77,0.79,0.74,0.49],"center":[0.33,0.4,0.48,0.54,0.56,0.54,0.51,0.44,0.47],"gap":0.018,"noseRound":0.15,"tailRound":0.12,"roofCrown":0.055,"cabinFront":0.75,"cabinMiddle":0.98,"cabinBack":0.48,"windSweep":0.075,"lampStyle":"vertical","wingSpan":1.03},
    'vortex-f1':{"kind":"formula","width":[0.26,0.22,0.24,0.31,0.57,0.58,0.4,0.36,0.33],"hood":[0.14,0.2,0.27,0.39,0.45,0.51,0.48,0.42,0.34],"cabin":[-0.28,-0.05,0.17,0.42],"pillars":[],"peak":0.95,"window":0.54,"taper":0.15,"wheel":0.36,"rim":0.71,"axles":[-0.64,0.64],"track":0.79,"ride":0.075,"tire":[0.285,0.36],"spokes":12,"front":"formula","rear":"formula","wing":"formula","vent":"tunnel","deckCrown":0.01,"open":true,"door":[-0.36000000000000004,0.15000000000000002],"reference":"Original open-wheel hybrid formula racer","shoulder":[0.42,0.64,0.8,0.83,0.8,0.81,0.82,0.7,0.5],"center":[0.35,0.43,0.52,0.6,0.64,0.61,0.56,0.54,0.5],"gap":0.019,"noseRound":0.18,"tailRound":0.13,"roofCrown":0.085,"cabinFront":0.77,"cabinMiddle":0.99,"cabinBack":0.46,"windSweep":0.085,"lampStyle":"angular"}
  };
  function blueprint(model){const v=BODY_BLUEPRINTS[model.visualId];if(!v)throw Error('Missing blueprint '+model.name);return v;}
  const rings=[-1,-.87,-.68,-.46,-.09,.26,.61,.85,1];
  // Monotone cubic interpolation, no overshoot at control points.
  function curveSample(xs,ys,x){
    const count=xs.length;
    x=M.clamp(x,xs[0],xs[count-1]);
    let i=count-2;
    for(let n=0;n<count-1;n++)if(x<=xs[n+1]){i=n;break;}
    const slope=j=>(ys[j+1]-ys[j])/(xs[j+1]-xs[j]);
    const tangent=j=>{
      if(j===0)return slope(0);
      if(j===count-1)return slope(count-2);
      const a=slope(j-1),b=slope(j);
      if(a*b<=0)return 0;
      const h0=xs[j]-xs[j-1],h1=xs[j+1]-xs[j],w1=2*h1+h0,w2=h1+2*h0;
      return (w1+w2)/(w1/a+w2/b);
    };
    const h=xs[i+1]-xs[i],t=(x-xs[i])/h,t2=t*t,t3=t2*t;
    return (2*t3-3*t2+1)*ys[i]+(t3-2*t2+t)*h*tangent(i)+(-2*t3+3*t2)*ys[i+1]+(t3-t2)*h*tangent(i+1);
  }

  // The wheel opening only removes material below the shoulder. It never raises
  // the hood, cabin or body silhouette.
  function bodyProfile(model,z){
    const v=blueprint(model),long=model.size[1]/2;
    const d=Math.min(...v.axles.map(a=>Math.abs(a-z)*long)),r=v.wheel+v.gap,cy=v.wheel+.003;
    const cut=d<r?cy+Math.sqrt(Math.max(0,r*r-d*d)):v.ride;
    const bottom=d<r?mix(v.ride,cut,1-smooth(r-.012,r,d)):v.ride;
    return {shoulder:curveSample(rings,v.shoulder,z),center:curveSample(rings,v.center,z),bottom,clearance:r};
  }
  function bodyStations(model,coarse){
    const v=blueprint(model),long=model.size[1]/2,steps=coarse?26:112;
    const stations=Array.from({length:steps+1},(_,i)=>-1+2*i/steps);
    for(const a of v.axles){
      const r=(v.wheel+v.gap)/long;
      for(let i=0;i<=(coarse?10:28);i++)stations.push(a+r*Math.cos(i/(coarse?10:28)*Math.PI));
      stations.push(a-r-.008,a+r+.008);
    }
    return [...new Set(stations.filter(z=>z>=-1&&z<=1).map(z=>Math.round(z*1e7)/1e7))].sort((a,b)=>a-b);
  }
  function build(model,upgrades=[],coarse=false){
    const type=model.shape,v=blueprint(model),sport=upgrades.includes('tires'),aero=upgrades.includes('aero'),sportBrake=upgrades.includes('brakes'),[width,length,height]=model.size;
    const half=width*.5,long=length*.5,radius=v.wheel,material=new Map(),faces=[];
    const paintMesh=(key,points,normal)=>{
      if(Math.hypot(...cross(sub(points[1],points[0]),sub(points[2],points[0])))<1e-10)return;
      faces.push({points,material:key,normal,wheel:wheel[3]?{x:wheel[0],y:wheel[1],z:wheel[2],kind:wheel[3]}:null});
    };
    let wheel=[0,0,0,0];
    const batches=key=>{if(!material.has(key))material.set(key,[]);return material.get(key);};
    function triangle(key,a,b,c,na,nb,nc){
      if(Math.hypot(...cross(sub(b,a),sub(c,a)))<1e-10)return;
      if(coarse){paintMesh(key,[a,b,c],unit(add(add(na,nb),nc)));return;}
      batches(key).push(...a,...na,...wheel,...b,...nb,...wheel,...c,...nc,...wheel);
    }
    function plane(key,points,normal){
      const n=normal||unit(cross(sub(points[1],points[0]),sub(points[2],points[0])));
      if(coarse){paintMesh(key,points,n);return;}
      for(let j=1;j<points.length-1;j++)triangle(key,points[0],points[j],points[j+1],n,n,n);
    }
    function surface(key,fn,nu,nv,flip=false,stations=null){
      if(coarse){nu=Math.max(2,Math.min(24,Math.ceil(nu*.20)));nv=Math.max(1,Math.min(5,Math.ceil(nv*.22)));}
      if(stations)nu=stations.length-1;
      const data=[];
      for(let i=0;i<=nu;i++){
        const row=[];
        for(let j=0;j<=nv;j++){
          const u=stations?(stations[i]+1)/2:i/nu,vp=j/nv,p=fn(u,vp);
          const du=sub(fn(u+.0008,vp),fn(u-.0008,vp)),dv=sub(fn(u,vp+.0008),fn(u,vp-.0008));
          row.push([p,mul(unit(cross(du,dv)),flip?-1:1)]);
        }
        data.push(row);
      }
      for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){
        const [a,na]=data[i][j],[b,nb]=data[i+1][j],[c,nc]=data[i+1][j+1],[d,nd]=data[i][j+1];
        if(coarse)paintMesh(key,[a,b,c,d],unit(add(add(na,nb),add(nc,nd))));else{triangle(key,a,b,c,na,nb,nc);triangle(key,a,c,d,na,nc,nd);}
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
      const stride=coarse?Math.max(1,Math.ceil(points.length/8)):1;
      for(let i=0;i<points.length-1;i+=stride){
        const from=points[i],to=points[Math.min(i+stride,points.length-1)],along=unit(cross(sub(to,from),n)), off=mul(along,width);
        if(Math.hypot(...off)>0)plane(key,[add(from,off),sub(from,off),sub(to,off),add(to,off)],n);
      }
    }
    if(v.kind==='formula'){
      const loft=(key,rows,n=coarse?12:32)=>{
        const ring=(row,a)=>[row[1]*Math.cos(a),row[2]+row[3]*Math.sin(a),row[0]];
        for(let i=1;i<rows.length;i++)for(let j=0;j<n;j++){
          const a=j/n*TAU,b=(j+1)/n*TAU;
          plane(key,[ring(rows[i-1],a),ring(rows[i-1],b),ring(rows[i],b),ring(rows[i],a)]);
        }
        for(const row of [rows[0],rows.at(-1)])plane(key,Array.from({length:n},(_,i)=>ring(row,i/n*TAU)),[0,0,row===rows[0]?-1:1]);
      };
      loft('paint',[[-2.55,.085,.20,.09],[-2.17,.145,.29,.16],[-1.45,.19,.38,.20],[-.65,.29,.43,.28],[.15,.34,.47,.32],[.75,.28,.48,.31],[1.45,.25,.39,.25],[2.28,.16,.28,.15]]);
      box('carbon',0,.12,.43,1.58,.075,2.52);
      const airfoil=(key,x,y,z,width,chord,thickness)=>{
        const points=[[-.5,0],[-.34,.40],[0,.5],[.36,.18],[.5,-.05],[.02,-.5],[-.37,-.30]];
        for(let i=0;i<points.length;i++){
          const p=points[i],q=points[(i+1)%points.length];
          plane(key,[[x-width/2,y+p[1]*thickness,z+p[0]*chord],[x+width/2,y+p[1]*thickness,z+p[0]*chord],[x+width/2,y+q[1]*thickness,z+q[0]*chord],[x-width/2,y+q[1]*thickness,z+q[0]*chord]]);
        }
        for(const s of [-1,1])plane(key,points.map(p=>[x+s*width/2,y+p[1]*thickness,z+p[0]*chord]),[s,0,0]);
      };
      for(const s of [-1,1]){
        const x=s*.48;
        box('carbon',x,.34,-.32,.38,.24,.13);
        airfoil('paint',x,.35,.57,.40,1.64,.38);
        box('black',x,.34,-.40,.32,.16,.04);
        for(let i=0;i<5;i++)box('trim',x,.49,.20+i*.12,.25,.012,.055);
        box('carbon',s*.79,.19,-2.36,.045,.30,.56);
        box('carbon',s*.66,.86,2.39,.045,.39,.45);
        box('carbon',s*.21,.65,2.23,.075,.45,.16);
        box('carbon',s*.35,.19,-2.15,.07,.29,.24);
        for(const axle of v.axles){
          const z=axle*long,xc=s*half*v.track;
          for(const [h,span] of [[.23,.35],[.46,.30]])for(const sign of [-1,1])molding('carbon',[[s*.21,h,z+sign*span],[xc-s*.10,.36,z]],.022,[0,1,0]);
          molding('alloy',[[s*.26,.56,z+.15],[xc-s*.11,.25,z]],.018,[0,1,0]);
          molding('trim',[[s*.20,.33,z-.25],[xc-s*.10,.35,z-.08]],.013,[0,1,0]);
        }
      }
      airfoil('carbon',0,.14,-2.37,1.82,.50,.085);
      airfoil('paint',0,.245,-2.29,1.73,.34,.07);
      airfoil('carbon',0,.34,-2.22,1.55,.23,.055);
      airfoil('carbon',0,.83,2.38,1.34,.42,.11);
      airfoil(aero?'carbon':'paint',0,.98,2.40,aero?1.38:1.26,.23,.07);
      box('carbon',0,.28,2.48,.70,.16,.34);
      for(const x of [-.26,-.13,0,.13,.26])box('carbon',x,.16,2.44,.024,.20,.41);
      box('black',0,.66,-.16,.41,.075,.71);
      box('trim',0,.72,.12,.29,.12,.33);
      box('glass',0,.69,-.49,.29,.12,.055);
      box('black',0,.76,-.38,.26,.12,.095);
      box('alloy',0,.76,-.438,.13,.048,.012);
      for(const s of [-1,1])molding('carbon',[[s*.29,.70,.30],[s*.30,.89,.06],[s*.23,.91,-.32],[0,.90,-.52]],.038,[0,1,0]);
      molding('carbon',[[0,.90,-.52],[0,.64,-.77]],.032,[1,0,0]);
      loft('paint',[[.36,.18,.84,.19],[.62,.19,.83,.18],[.95,.10,.65,.12]]);
      box('black',0,.94,.35,.16,.10,.06);box('tail',0,.39,2.55,.14,.10,.035);
      for(const s of [-1,1])for(const axle of v.axles){
        const xc=s*half*v.track,zc=axle*long,cy=radius+.003,ww=v.tire[axle<0?0:1],rim=radius*(sport?.76:.71),faceX=xc+s*ww*.50;
        wheel=[xc,cy,zc,axle<0?2:1];
        surface('rubber',(u,t)=>{const a=u*TAU,r=radius-.035*(1-Math.sin(Math.PI*t));return [xc+(t-.5)*ww,cy+Math.sin(a)*r,zc+Math.cos(a)*r];},56,12,true);
        const ring=(key,x,r1,r2)=>surface(key,(u,t)=>[x,cy+Math.sin(u*TAU)*mix(r1,r2,t),zc+Math.cos(u*TAU)*mix(r1,r2,t)],48,3,s>0);
        ring('rubber',faceX,rim,radius-.033);ring('alloy',faceX+s*.004,rim*.92,rim);ring('black',faceX-s*.008,0,rim*.93);ring('brake',faceX-s*.005,rim*.27,rim*.86);
        for(let j=0;j<(sport?10:12);j++){const n=sport?10:12,a=j/n*TAU,q=(r,d)=>[faceX+s*.006,cy+r*Math.sin(a+d),zc+r*Math.cos(a+d)];plane('alloy',[q(rim*.20,-.13),q(rim*.91,-.06),q(rim*.91,.06),q(rim*.20,.13)],[s,0,0]);}
        ring('chrome',faceX+s*.012,0,rim*.22);
        plane('trim',Array.from({length:6},(_,i)=>[faceX+s*.018,cy+Math.sin(i/6*TAU)*rim*.16,zc+Math.cos(i/6*TAU)*rim*.16]),[s,0,0]);
        wheel=[xc,cy,zc,axle<0?4:3];box(sportBrake?'amber':'caliper',faceX-s*.012,cy+.03,zc+.16,.018,.13,.065);
      }
      return coarse?faces:material;
    }
    const p=(x,y,z)=>[x*half,y*height,z*long];
    const wheelZ=v.axles,stations=bodyStations(model,coarse);
    const rally=v.kind.startsWith('rally'),prototype=v.kind==='prototype',low=v.kind==='supercar'||v.kind.includes('hypercar')||prototype;
    const girth=z=>curveSample(rings,v.width,z)*half;
    const profileAt=z=>bodyProfile(model,z);
    const top=z=>profileAt(z).shoulder;
    const lower=z=>profileAt(z).bottom;
    const belt=z=>profileAt(z).center;
    const bodyZ=(z,q)=>z*long-Math.sign(z)*(z<0?v.noseRound:v.tailRound)*Math.abs(q)**2.1*smooth(.87,1,Math.abs(z));
    function side(z,t,sgn){
      const h=top(z),bot=Math.min(lower(z),h-.022),cent=girth(z),at=mix(bot,h,t);
      const rolled=.048*(1-smooth(0,.35,t))+.036*smooth(.65,1,t);
      const archProximity=Math.max(...wheelZ.map(a=>Math.exp(-(((z-a)*long/.55)**4))));
      // Width bulges are bounded and continuous, never vertical height bulges.
      const flare=rally?v.flare*archProximity*(.82+.18*Math.sin(t*Math.PI)-.48*smooth(.65,1,t)):(low?.019:.012)*archProximity*Math.sin(Math.PI*(.18+.75*t));
      const waist=(rally?.030:low?.045:.018)*Math.sin(Math.PI*t)*Math.exp(-(((z-.02)/.48)**4));
      return [sgn*(cent*(1-rolled)+flare-waist),at,bodyZ(z,1)];
    }
    function deck(z,q){
      const t=Math.abs(q),edge=top(z),x=side(z,1,1)[0];
      const center=belt(z)+v.deckCrown*(1-t*t);
      const blend=low?smooth(.32,1,t):smooth(0,1,t);
      return [q*x,mix(center,edge,blend),bodyZ(z,q)];
    }
    for(const sgn of [-1,1]){
      surface('paint',(u,t)=>side(-1+u*2,t,sgn),124,12,sgn>0,stations);
      const sillStart=wheelZ[0]+(radius+v.gap+.04)/long,sillEnd=wheelZ[1]-(radius+v.gap+.04)/long;
      surface(low||rally?'carbon':'paint',(u,t)=>{
        const z=mix(sillStart,sillEnd,u),a=side(z,.04,sgn);
        return [a[0]+sgn*(rally?.022:.009)*t,a[1]-.026*(1-t),a[2]];
      },29,3,sgn>0);
      for(const axle of wheelZ){
        const rad=radius+v.gap,cy=radius+.003;
        const lip=theta=>{
          const z=axle+rad*Math.cos(theta)/long,edge=side(z,0,sgn);
          return [edge[0]+sgn*.004,cy+rad*Math.sin(theta),z*long];
        };
        surface('black',(u,t)=>{const q=lip(Math.PI*u);return [q[0]-sgn*(.006+t*(rally?.19:.10)),q[1]-.004*t,q[2]];},36,4,sgn<0);
        const line=Array.from({length:37},(_,j)=>lip(j/36*Math.PI));
        molding(rally?'trim':'seam',line,rally?.010:.004,[sgn,0,0]);
        if(rally){
          // Separate thick flared wheel-arch shell, with a folded return at the lip.
          // Its outer radius never exceeds the independently authored shoulder.
          const archPanel=(u,t)=>{
            const theta=Math.PI*u,z=axle+rad*Math.cos(theta)/long;
            const y=cy+rad*Math.sin(theta);
            const z2=axle+(rad+.065)*Math.cos(theta)/long;
            const upper=top(z2),outerY=Math.min(upper-.009,y+.053*Math.sin(theta)+.017);
            const outer=side(z2,M.clamp((outerY-lower(z2))/Math.max(.025,upper-lower(z2)),0,1),sgn);
            const q=lip(theta);
            return [mix(q[0]+sgn*.018,outer[0]+sgn*.025,t),mix(y,outerY,t),mix(q[2],bodyZ(z2,1),t)];
          };
          surface('paint',archPanel,44,5,sgn<0);
          const edge=Array.from({length:45},(_,j)=>archPanel(j/44,0));
          molding('trim',edge,.008,[sgn,0,0]);
          const crease=Array.from({length:45},(_,j)=>archPanel(j/44,1));
          molding('seam',crease,.003,[sgn,0,0]);
          // Deep rubber mud flap, supported by a small bracket behind each tyre.
          const z=axle+(rad+.028)/long,x=sgn*half*v.track,w=v.tire[axle<0?0:1]+.10;
          box('rubber',x,.175,z*long,w,.245,.023);
          box('carbon',x,.294,z*long-.025,w,.028,.060);
          // Visible suspension components inside the raised wheel well.
          const springX=sgn*(half*v.track-.115),springBottom=cy+.09,springTop=Math.min(top(axle)-.02,cy+.39);
          const strut=(key,x0,y0,z0,x1,y1,z1,radius)=>{
            const axis=unit([x1-x0,y1-y0,z1-z0]),b=unit(cross(axis,Math.abs(axis[1])>.9?[0,0,1]:[0,1,0])),d=cross(axis,b);
            surface(key,(u,t)=>add([mix(x0,x1,t),mix(y0,y1,t),mix(z0,z1,t)],add(mul(b,radius*Math.cos(u*TAU)),mul(d,radius*Math.sin(u*TAU)))),20,3);
          };
          strut('chrome',springX,springBottom,axle*long,springX-sgn*.037,springTop,axle*long,.018);
          strut('trim',springX,springBottom,axle*long,springX-sgn*.015,springBottom+.13,axle*long,.034);
          const coil=Array.from({length:coarse?65:145},(_,j)=>{const f=j/(coarse?64:144),ang=f*TAU*6;return [springX-sgn*.037*f+.044*Math.cos(ang),mix(springBottom+.055,springTop-.02,f),axle*long+.044*Math.sin(ang)];});
          molding(v.kit==='box'?'amber':'white',coil,.006,[0,0,1]);
          strut('alloy',springX,cy,axle*long,sgn*half*.52,v.ride+.035,axle*long-.13,.021);
        }
      }
    }
    surface('paint',(u,t)=>deck(-1+u*2,2*t-1),124,24,true,stations);
    const fascia=(end,x,t,depth=0)=>{
      const s=side(end,t,x<0?-1:1),q=Math.abs(x),upper=deck(end,x),lowerY=v.ride;
      return [s[0]*q,mix(lowerY,upper[1],t),bodyZ(end,x)+end*(.025*(1-q*q)*Math.sin(t*Math.PI)+depth)];
    };
    for(const end of [-1,1])surface('paint',(u,t)=>fascia(end,2*u-1,t),38,18,end<0);
    surface('black',(u,t)=>{const z=mix(-1,1,u);return [girth(z)*.78*(2*t-1),v.ride+.004,z*long];},36,4,true);
    const nose=(key,end,points,depth=.010)=>{
      const map=p=>fascia(end,M.clamp(p[0],-.995,.995),M.clamp(p[1],.015,.985),depth);
      if(coarse){plane(key,points.map(map),[0,0,end]);return;}
      const split=(a,b,c,level)=>{
        if(!level){const p=map(a),q=map(b),s=map(c),n=unit(cross(sub(q,p),sub(s,p)));triangle(key,p,q,s,n,n,n);return;}
        const ab=mul(add(a,b),.5),bc=mul(add(b,c),.5),ca=mul(add(c,a),.5);
        split(a,ab,ca,level-1);split(ab,b,bc,level-1);split(ca,bc,c,level-1);split(ab,bc,ca,level-1);
      };
      for(let j=1;j<points.length-1;j++)split(points[0],points[j],points[j+1],2);
    };
    const panel=(key,end,x,y,w,h,depth=.019)=>nose(key,end,[[x-w/2,y-h/2],[x+w/2,y-h/2],[x+w/2,y+h/2],[x-w/2,y+h/2]],depth);
    const disk=(key,end,x,y,rx,ry,depth=.019,n=18)=>nose(key,end,Array.from({length:coarse?Math.min(n,10):n},(_,i)=>[x+Math.cos(i/(coarse?Math.min(n,10):n)*TAU)*rx,y+Math.sin(i/(coarse?Math.min(n,10):n)*TAU)*ry]),depth);
    const sym=(key,end,points,depth)=>{for(const s of [-1,1])nose(key,end,points.map(([x,y])=>[s*x,y]),depth);};
    const intakes=(x=.68,wide=.22)=>sym('black',-1,[[x-wide/2,.12],[x+wide/2,.14],[x+wide/2-.04,.42],[x-wide/2+.03,.45]],.020);
    const grille=(w,h,y,vertical=false)=>{
      panel('trim',-1,0,y,w+.035,h+.035,.016);panel('black',-1,0,y,w,h,.024);
      const n=vertical?10:4;
      for(let i=0;i<n;i++)if(vertical)panel('chrome',-1,-w*.45+i*w*.90/(n-1),y,.015,h*.86,.032);else panel('trim',-1,0,y-h*.39+i*h*.78/(n-1),w*.94,.016,.032);
    };
    const lamp=(shape,inner)=>{sym('black',-1,shape,.019);sym('head',-1,inner,.030);};
    switch(v.front){
      case 'hatch':grille(.64,.22,.52);panel('black',-1,0,.19,.95,.15);lamp([[.37,.56],[.91,.54],[.87,.91],[.43,.84]],[[.43,.61],[.83,.59],[.80,.82],[.48,.77]]);break;
      case 'round':grille(.75,.28,.34);for(const s of [-1,1]){disk('trim',-1,s*.69,.75,.19,.23);disk('head',-1,s*.69,.75,.145,.17,.030);}break;
      case 'rally':grille(.74,.27,.54);panel('black',-1,0,.20,1.03,.18);lamp([[.43,.60],[.93,.61],[.91,.89],[.44,.90]],[[.49,.65],[.87,.65],[.85,.85],[.50,.84]]);for(const s of [-1,1])disk('head',-1,s*.70,.28,.10,.135);break;
      case 'oval':disk('trim',-1,0,.33,.56,.24);disk('black',-1,0,.33,.51,.19,.027);for(let i=0;i<8;i++)panel('chrome',-1,(i-3.5)*.117,.33,.013,.25*(1-Math.abs(i-3.5)*.11),.034);lamp([[.49,.61],[.92,.58],[.87,.90],[.57,.84]],[[.54,.65],[.86,.64],[.83,.77],[.60,.79]]);intakes(.78,.21);break;
      case 'prototype':sym('black',-1,[[.09,.12],[.85,.11],[.77,.44],[.28,.49]],.020);lamp([[.57,.46],[.92,.40],[.87,.92],[.66,.86]],[[.65,.51],[.86,.47],[.81,.83],[.70,.79]]);panel('carbon',-1,0,.30,.14,.45,.026);break;
      case 'vertical-grille':grille(.79,.62,.55,true);lamp([[.48,.60],[.93,.59],[.89,.90],[.49,.86]],[[.52,.68],[.87,.66],[.85,.78],[.52,.79]]);intakes(.72,.26);break;
      case 'roadster':disk('black',-1,0,.30,.66,.23,.023);lamp([[.43,.61],[.91,.55],[.81,.92],[.58,.85]],[[.51,.65],[.81,.63],[.74,.81],[.60,.77]]);for(const s of [-1,1])disk('amber',-1,s*.76,.29,.05,.11);break;
      case 'blade':sym('black',-1,[[.14,.11],[.86,.08],[.80,.48],[.35,.43]],.020);lamp([[.33,.75],[.93,.57],[.83,.93],[.44,.94]],[[.42,.80],[.86,.65],[.80,.83],[.47,.86]]);break;
      case 'arrow':sym('black',-1,[[.05,.10],[.93,.11],[.82,.47],[.34,.53]],.020);lamp([[.37,.56],[.94,.49],[.84,.93],[.59,.77]],[[.48,.62],[.86,.58],[.80,.80],[.66,.71]]);sym('head',-1,[[.50,.67],[.76,.86],[.80,.83],[.56,.64]],.038);break;
      case 'quad':grille(.86,.23,.58,true);panel('black',-1,0,.22,1.12,.19);for(const s of [-1,1])for(const x of [.55,.80]){disk('trim',-1,s*x,.77,.13,.17);disk('head',-1,s*x,.77,.095,.125,.030);}break;
      case 'luxury':disk('trim',-1,0,.47,.68,.37);disk('black',-1,0,.47,.63,.31,.028);for(let i=0;i<10;i++)panel('chrome',-1,(i-4.5)*.116,.47,.012,.51*(1-Math.abs(i-4.5)*.085),.036);lamp([[.51,.65],[.95,.58],[.88,.89],[.60,.85]],[[.57,.72],[.87,.66],[.83,.81],[.62,.80]]);break;
      case 'split':sym('black',-1,[[.06,.08],[.94,.08],[.82,.50],[.28,.48]],.023);sym('carbon',-1,[[.15,.17],[.78,.17],[.71,.30],[.22,.34]],.032);lamp([[.42,.58],[.95,.42],[.86,.94],[.62,.86]],[[.49,.63],[.87,.50],[.82,.84],[.65,.78]]);sym('head',-1,[[.60,.73],[.86,.57],[.84,.62],[.64,.77]],.038);break;
    }
    panel('badge',-1,0,.91,.05,.075,.028);
    if(type<3)panel('plate',-1,0,.22,.34,.12,.038);
    panel('trim',1,0,.19,1.22,.20,.019);
    const tail=(x,y,w,h)=>panel('tail',1,x,y,w,h,.035);
    switch(v.rear){
      case 'upright':sym('trim',1,[[.65,.42],[.96,.47],[.94,.96],[.67,.94]],.024);sym('tail',1,[[.72,.47],[.90,.50],[.89,.91],[.73,.89]],.034);break;
      case 'round':for(const s of [-1,1])for(const x of [.49,.75]){disk('black',1,s*x,.67,.13,.19);disk('tail',1,s*x,.67,.105,.15,.035);}break;
      case 'vertical':sym('tail',1,[[.72,.35],[.91,.37],[.90,.98],[.74,.95]],.035);break;
      case 'slit':for(const s of [-1,1])tail(s*.59,.75,.63,.08);break;
      case 'race':for(const s of [-1,1]){tail(s*.67,.73,.45,.08);tail(s*.67,.59,.38,.06);}break;
      case 'l':sym('tail',1,[[.26,.67],[.91,.70],[.89,.91],[.75,.91],[.76,.78],[.26,.75]],.035);break;
      case 'oval':for(const s of [-1,1]){disk('trim',1,s*.64,.65,.27,.22);disk('tail',1,s*.64,.65,.22,.16,.035);}break;
      case 'hex':for(const s of [-1,1])for(const x of [.49,.77]){disk('black',1,s*x,.65,.13,.19,.021,6);disk('tail',1,s*x,.65,.10,.14,.035,6);}break;
      case 'bar':tail(0,.79,1.77,.072);sym('tail',1,[[.68,.78],[.92,.80],[.88,.48],[.80,.48]],.035);break;
      case 'blocks':for(const s of [-1,1]){tail(s*.65,.75,.51,.21);panel('trim',1,s*.65,.75,.025,.21,.040);}break;
      case 'crescent':sym('tail',1,[[.31,.69],[.90,.58],[.88,.78],[.49,.86],[.31,.80]],.035);break;
      case 'ring':for(const s of [-1,1]){disk('tail',1,s*.65,.66,.24,.23,.032);disk('black',1,s*.65,.66,.17,.15,.042);}break;
    }
    panel('plate',1,0,.43,.34,.15,.040);
    if(type>=3)for(const s of [-1,1])for(let i=0;i<3;i++)panel('carbon',1,s*(.19+i*.20),.15,.032,.24,.039);
    const exhausts=['prototype','hybrid-hypercar'].includes(v.kind)?[0]:['sedan','hatch'].includes(v.kind)?[-.65]:[-.61,.61];
    for(const x of exhausts){disk('chrome',1,x,.20,.10,.12,.037);disk('black',1,x,.20,.069,.083,.045);}
    // Sculpted light housings follow the deck, not floating over the bumper.
    const wrapLamp=(sgn,z0,z1,q0,q1,roundLamp=false)=>{
      const outline=(u,t)=>{
        const a=roundLamp?Math.max(0,Math.sin(M.clamp(u,0,1)*Math.PI))**.55:1;
        const q=mix(q0,q1,.5+(t-.5)*a),z=mix(z0,z1,u)+.025*t;
        return add(deck(z,sgn*q),[0,.007,0]);
      };
      surface('black',outline,18,8,true);
      surface('glass',(u,t)=>add(outline(.08+.84*u,.10+.80*t),[0,.004,0]),14,6,true);
      surface('head',(u,t)=>add(outline(.13+.64*u,.21+.16*t),[0,.009,0]),14,2,true);
      if(roundLamp)surface('head',(u,t)=>add(outline(.32+.37*u,.54+.20*t),[0,.009,0]),8,2,true);
    };
    if(type>=3||v.open||v.kind==='coupe')for(const sgn of [-1,1]){
      const oval=['oval','coupe'].includes(v.lampStyle);
      const shape=({oval:[-.92,-.65,.58,.90],coupe:[-.96,-.73,.54,.88],vertical:[-.94,-.66,.72,.92],narrow:[-.99,-.87,.55,.93],blade:[-.99,-.88,.45,.91],swept:[-.97,-.73,.64,.95],slim:[-.99,-.85,.56,.93],angular:[-.98,-.78,.68,.92]})[v.lampStyle]||[-.98,-.81,.58,.93];
      wrapLamp(sgn,...shape,oval);
    }
    if(v.kind==='hatch')panel('trim',-1,0,.62,.73,.035,.038);
    if(rally){
      const coupe=v.kind==='rally-coupe';
      const mouth=coupe?[[ -.76,.12],[.76,.12],[.70,.57],[-.70,.57]]:[[-.63,.13],[.63,.13],[.71,.48],[-.71,.48]];
      nose('black',-1,mouth,.029);
      for(let j=0;j<7;j++)panel('trim',-1,0,.16+j*(coupe?.052:.041),coupe?1.31:1.16,.011,.041);
      if(coupe){
        sym('head',-1,[[.42,.77],[.90,.62],[.92,.70],[.50,.86]],.045);
        sym('carbon',-1,[[.79,.16],[.99,.23],[.96,.51],[.81,.42]],.045);
      }else{
        sym('head',-1,[[.39,.70],[.88,.73],[.91,.81],[.43,.79]],.045);
        sym('trim',-1,[[.72,.24],[.97,.23],[.90,.45],[.76,.42]],.045);
      }
      sym('carbon',-1,[[.68,.08],[.98,.12],[.93,.44],[.77,.40]],.038);
      panel('white',-1,0,.065,1.50,.05,.031);
    }
    const [front,frontRoof,rearRoof,back]=v.cabin;
    // The cockpit is an arched loft with a narrowing windshield and rear glass.
    // The front/rear transitions terminate on the deck along the entire width.
    const sideWidth=(z,t)=>{
      const progress=M.clamp((z-front)/(back-front),0,1);
      const envelope=curveSample([0,.27,.54,.78,1],[v.cabinFront,1,v.cabinMiddle,.91,v.cabinBack],progress);
      const maxWidth=side(z,1,1)[0]-.020;
      return Math.min(maxWidth,half*(v.window*envelope-v.taper*t));
    };
    const sideBase=z=>deck(z,M.clamp(sideWidth(z,0)/side(z,1,1)[0],.30,.97))[1]+.004;
    function cabinHeight(z){
      if(z<=frontRoof)return mix(sideBase(front),height*v.peak-v.roofCrown*.76,smooth(front,frontRoof,z));
      if(z>=rearRoof)return mix(height*v.peak-v.roofCrown*.85,sideBase(back),smooth(rearRoof,back,z));
      const u=M.clamp((z-frontRoof)/(rearRoof-frontRoof),0,1);
      return height*v.peak-v.roofCrown*(.76+.09*u)+.014*Math.sin(Math.PI*u);
    }
    const glassAmount=z=>M.clamp((cabinHeight(z)-sideBase(z))/(height*.28),0,1);
    function cabinTop(z,q){
      const wrap=Math.abs(q),edge=cabinHeight(z),amount=glassAmount(z);
      const roofWidth=sideWidth(z,amount),x=roofWidth*q;
      const sweep=(z<frontRoof?1-smooth(front,frontRoof,z):z>rearRoof?smooth(rearRoof,back,z):0)*v.windSweep*wrap*wrap;
      const end=z<frontRoof?1:-1;
      const base=deck(z,M.clamp(x/side(z,1,1)[0],-.98,.98))[1]+.004;
      const y=mix(base,edge+v.roofCrown*(1-wrap*wrap),smooth(0,.35,amount));
      return [x,y,z*long+end*sweep];
    }
    function cabinSide(z,t,sgn){
      const roof=cabinTop(z,sgn),base=[sgn*sideWidth(z,0),sideBase(z),z*long];
      const p=base.map((x,i)=>mix(x,roof[i],t));
      p[0]+=sgn*.025*Math.sin(Math.PI*t)*glassAmount(z);
      return p;
    }
    if(v.open){
      const wind=(u,q)=>[q*mix(sideWidth(front,0),sideWidth(frontRoof,1),u),mix(sideBase(front),height*v.peak,u)+(1-q*q)*.015,mix(front,frontRoof,u)*long];
      surface('glass',(u,t)=>wind(u,t*2-1),22,14,true);
      molding('chrome',Array.from({length:21},(_,i)=>wind(1,i/10-1)),.012,[0,.8,-.4]);
      for(const sgn of [-1,1]){molding('trim',Array.from({length:13},(_,i)=>wind(i/12,sgn)),.012,[sgn,.1,0]);box('black',sgn*half*.31,height*.625,(rearRoof-.035)*long,.34,.17,.36);box('trim',sgn*half*.31,height*.742,(rearRoof-.035)*long+.08,.28,.19,.11);box('carbon',sgn*half*.31,height*.78,(rearRoof-.035)*long+.17,.20,.15,.10);}
      surface('black',(u,t)=>add(deck(mix(front+.04,back-.045,u),(t*2-1)*.69),[0,.012,0]),22,12,true);
    }else{
    for(const [a,b,key]of [[front,frontRoof,'glass'],[frontRoof,rearRoof,'paint'],[rearRoof,back,'glass']]){
      surface(key,(u,t)=>cabinTop(mix(a,b,u),2*t-1),31,13,true);
    }
    for(const sgn of [-1,1]){
      surface('glass',(u,t)=>{
        const z=mix(front,back,u), top=cabinTop(z,sgn);
        return cabinSide(z,t,sgn);
      },42,14,sgn>0);
      const gutter=Array.from({length:36},(_,i)=>add(cabinTop(mix(front,back,i/35),sgn),[sgn*.004,.003,0]));
      molding('trim',gutter,.009,[sgn*.75,.65,0]);
      const trim=Array.from({length:31},(_,i)=>{
        const z=mix(front,back,i/30);
        return add(cabinSide(z,.035,sgn),[sgn*.006,.004,0]);
      });
      molding('trim',trim,.009,[sgn,0,0]);
      for(const z of [front+.020,back-.032,...v.pillars]){
        surface('trim',(u,t)=>add(cabinSide(z+(.018+.008*t)*u,t,sgn),[sgn*.007,0,0]),4,8,sgn<0);
      }
    }
    }
    for(const sgn of [-1,1]){
      for(const z of v.door){
        const path=Array.from({length:17},(_,i)=>add(side(z+.022*Math.sin(i/16*Math.PI),.12+.80*i/16,sgn),[sgn*.014,0,0]));
        molding('seam',path,.0032,[sgn,0,0]);
      }
      // Use a subdued sculpted crease instead of a black stripe across the fenders.
      const belt=Array.from({length:64},(_,i)=>add(side(-.43+.86*i/63,.70,sgn),[sgn*.009,0,0]));
      molding('paint',belt,.003,[sgn,0,0]);
      const d=side(v.door.at(-1)-.07,.85,sgn);
      box('trim',d[0]+sgn*.008,d[1],d[2],.013,.028,.14);
      box('chrome',d[0]+sgn*.022,d[1]+.011,d[2],.024,.012,.116);
      const mirror=v.open?[0,sideBase(front)+.13,0]:cabinTop(front+.16,sgn);
      box('trim',sgn*(half*.88),mirror[1]-.10,(front+.13)*long,half*.37,.044,.059);
      box('paint',sgn*(half*1.012),mirror[1]-.075,(front+.138)*long,.13,.073,.15);
      box('glass',sgn*(half*1.012),mirror[1]-.077,(front+.214)*long,.114,.046,.006);
      const vent=(z0,z1,t0,t1)=>{
        const pt=(z,t)=>add(side(z,t,sgn),[sgn*.012,0,0]);
        plane('carbon',[pt(z0,t0),pt(z1,t0+.06),pt(z1,t1),pt(z0+.045,t1-.09)],[sgn,0,0]);
      };
      if(v.vent==='gill')for(let i=0;i<3;i++)vent(-.40+i*.054,-.38+i*.054,.38,.78);
      if(v.vent==='scoop')vent(.13,.46,.14,.84);
      if(v.vent==='tunnel'||v.vent==='pod')vent(-.08,.48,.10,.70);
      if(['hood','tunnel','pod','track'].includes(v.vent))for(let i=0;i<(v.vent==='hood'?3:5);i++){
        const z=-.57+i*.044,q=v.vent==='hood'?.46:v.vent==='track'?.63:.73;
        surface('carbon',(u,t)=>add(deck(z+t*.015,sgn*(q+u*.14)),[0,.004,0]),9,2,true);
      }
    }
    if(!v.open)for(const z of [front,frontRoof,rearRoof,back]){
      const strip=Array.from({length:25},(_,i)=>add(cabinTop(z,i/12-1),[0,.004,0]));
      molding('trim',strip,.009,[0,.86,z<0?-.51:.51]);
    }
    // Panel gaps follow the actual upper surface, without diagonal crossover seams.
    const hoodEnd=Math.min(-.20,front-.035);
    for(const sgn of [-1,1]){
      molding('seam',Array.from({length:46},(_,i)=>add(deck(mix(-.93,hoodEnd,i/45),sgn*.50),[0,.012,0])),.0027,[0,1,0]);
    }
    molding('seam',Array.from({length:31},(_,i)=>add(deck(hoodEnd,mix(-.50,.50,i/30)),[0,.012,0])),.0027,[0,1,0]);

    if(v.wing!=='none'||aero){
      const roofWing=v.wing==='roof',wrc=v.wing==='wrc',low=v.wing==='lip'||v.wing==='none';
      const z=wrc?(v.kit==='box'?.87:.84):roofWing?.81:v.wing==='fin'?.68:.84;
      const footingY=roofWing?height*.89:deck(z,.43)[1];
      const rise=wrc?.31:roofWing?.035:low?(aero?.19:.045):v.wing==='rally'?.17:v.wing==='gt'?.22:v.wing==='arch'?.21:.27;
      const topY=Math.min(height*1.10,wrc?height*.965+(aero?.045:0):footingY+rise+(aero&&!low?.085:0));
      const w=width*(wrc?v.wingSpan:v.wing==='prototype'?.97:v.wing==='fin'?.88:low?.76:.84);
      if(!low||aero)for(const sgn of [-1,1]){
        const x=sgn*w*.32,y=roofWing?footingY:deck(z,x/half)[1];
        if(wrc){const footZ=(z-.09)*long,tipZ=z*long;for(const dx of [-.018,.018])plane('carbon',[[x+dx,y,footZ-.065],[x+dx,y,footZ+.07],[x+dx,topY,tipZ+.047],[x+dx,topY,tipZ-.055]],[Math.sign(dx),0,0]);box('carbon',x,y+.025,footZ,.065,.05,.16);}else box('carbon',x,(y+topY)*.5,z*long,.037,Math.max(.025,topY-y),.093);
      }
      surface('carbon',(u,t)=>[(u-.5)*w,topY+(v.wing==='arch'?.07*Math.sin(u*Math.PI):0)+.025*t,z*long-.12+t*(wrc?.36:v.wing==='prototype'?.34:.24)],26,5,true);
      if(!low&&!roofWing)for(const sgn of [-1,1])box('carbon',sgn*w*.49,topY-.02,z*long+.025,.024,wrc?.22:.094,wrc?.38:.27);
      if(wrc){
        surface('carbon',(u,t)=>[(u-.5)*w*.96,topY-.105+.018*t,z*long-.04+t*.24],26,5,true);
        for(const sgn of [-1,1])box('carbon',sgn*w*.48,topY-.058,z*long+.035,.030,.20,.32);
      }
      if(v.wing==='fin')box('carbon',0,(deck(.43,0)[1]+topY)*.5,.57*long,.035,Math.max(.03,topY-deck(.43,0)[1]),.46);
    }
    if(rally){
      // Rally1-style gravel kit, no copied sponsor artwork.
      const roofZ=(frontRoof+rearRoof)*.5*long;
      const scoopW=v.kit==='box'?.31:.37,scoopZ=v.kit==='box'?.29:.35,scoopH=.105;
      const roofY=height*v.peak-.016;
      surface('paint',(u,t)=>[(t-.5)*scoopW*(1-.23*u),roofY+scoopH*Math.max(0,1-u)**1.4,roofZ+(u-.5)*scoopZ],20,10,true);
      box('black',0,roofY+.038,roofZ-scoopZ/2+.006,scoopW*.82,.067,.012);
      for(const sgn of [-1,1])plane('paint',[[sgn*scoopW/2,roofY,roofZ-scoopZ/2],[sgn*scoopW/2,roofY+scoopH,roofZ-scoopZ/2],[sgn*scoopW*.385,roofY,roofZ+scoopZ/2]],[sgn,0,0]);
      // Deep wrap-around gravel bumpers and aluminium skid plate.
      for(const end of [-1,1]){
        surface('carbon',(u,t)=>{
          const q=2*u-1,p=fascia(end,q,.045+.17*t,.010+.052*(1-t));
          return [p[0]*(1.025+.025*(1-t)),p[1]-.030*(1-t),p[2]];
        },40,5,end<0);
      }
      box('alloy',0,v.ride-.023,-long+.16,width*.64,.024,.38);
      box('carbon',0,v.ride+.037,-long-.012,width*.97,.038,.15);
      for(const sgn of [-1,1]){
        // Vertical air curtains in the flared bumper shoulders.
        for(let j=0;j<3;j++){
          const x=sgn*(.74+j*.067);
          panel('black',-1,x,.28,.036,.28,.048);
        }
        // Large exit vents behind the front arches.
        const grille=(z,t)=>add(side(z,t,sgn),[sgn*.018,0,0]);
        const start=wheelZ[0]+(radius+v.gap+.018)/long;
        for(let j=0;j<4;j++)surface('black',(u,t)=>grille(start+.025*j+.019*u,.30+.43*t),4,7,sgn<0);
      }
      for(const sgn of [-1,1]){
        const decorate=(key,points,offset=.009)=>{
          const map=([z,t])=>add(side(z,t,sgn),[sgn*offset,0,0]);
          const split=(a,b,c,n)=>{if(!n){plane(key,[map(a),map(b),map(c)],[sgn,0,0]);return;}const ab=mul(add(a,b),.5),bc=mul(add(b,c),.5),ca=mul(add(c,a),.5);split(a,ab,ca,n-1);split(ab,b,bc,n-1);split(ca,bc,c,n-1);split(ab,bc,ca,n-1);};
          for(let j=1;j<points.length-1;j++)split(points[0],points[j],points[j+1],coarse?1:3);
        };
        if(v.kind==='rally-coupe'){
          decorate('carbon',[[-.44,.12],[.42,.12],[.27,.44],[-.30,.38]],.017);
          decorate('white',[[-.38,.26],[.22,.29],[.08,.40],[-.41,.34]],.023);
        }else{
          decorate('darkblue',[[-.44,.18],[.43,.18],[.36,.41],[-.28,.53]],.017);
          decorate('white',[[-.30,.28],[.28,.28],[.14,.37],[-.36,.40]],.023);
        }
        decorate('white',[[-.18,.43],[.075,.43],[.075,.77],[-.18,.77]],.028);
        const digits=v.kit==='box'?['2','4']:['7','6'];
        const segments={2:[0,1,6,4,3],4:[5,6,1,2],7:[0,1,2],6:[0,5,6,4,2,3]};
        const lines=[[0,1,1,1],[1,.5,1,1],[1,0,1,.5],[0,0,1,0],[0,0,0,.5],[0,.5,0,1],[0,.5,1,.5]];
        digits.forEach((digit,i)=>{
          for(const j of segments[digit]){
            const [x0,y0,x1,y1]=lines[j],z=-.152+i*.109;
            const q0=z+x0*.067,q1=z+x1*.067,t0=.48+y0*.24,t1=.48+y1*.24;
            const dz=Math.abs(q0-q1)<.001?.009:0,dy=Math.abs(t0-t1)<.001?.018:0;
            decorate('black',[[q0-dz,t0-dy],[q1-dz,t1-dy],[q1+dz,t1+dy],[q0+dz,t0+dy]],.039);
          }
        });
        decorate('black',[[.36,.28],[.49,.31],[.50,.59],[.37,.65]],.014);
        const x=side(0,.04,sgn)[0]+sgn*.012;
        box('carbon',x+sgn*.030,v.ride+.020,0,.145,.060,length*.40);
        box('paint',x+sgn*.040,v.ride+.066,0,.145,.041,length*.39);
      }
    }
    if(prototype){
      const y0=deck(.10,0)[1],y1=height*.93;
      plane('carbon',[[0,y0,.14*long],[0,y1,.09*long],[0,y1,.75*long],[0,deck(.84,0)[1],.84*long]],[1,0,0]);
    }
    if(aero){box('carbon',0,v.ride+.04,-long-.045,width*.90,.038,.16);for(const side of [-1,1])box('carbon',side*half*.91,v.ride+.028,0,.078,.042,length*.48);}
    const rimRadius=radius*Math.min(rally?.68:.89,v.rim+(sport?(rally?.045:.09):0));
    for(const sgn of [-1,1])for(const z of wheelZ){
      const zc=z*long,wheelWidth=v.tire[z<0?0:1],xc=sgn*(half*v.track),cy=radius+.003;
      const axial=Array.from({length:10},(_,i)=>i/9);
      const faceX=xc+sgn*(wheelWidth*.534);
      wheel=[xc,cy,zc,z<0?2:1];
      function torus(a,t){
        const radiusV=radius-.040*(1-Math.max(0,Math.sin(t*Math.PI))**.49);
        return [xc+(t-.5)*wheelWidth,cy+Math.sin(a)*radiusV,zc+Math.cos(a)*radiusV];
      }
      surface('rubber',(u,t)=>torus(u*TAU,t),56,12,true);
      if(!coarse)for(const w of axial.slice(1,-1)){
        const path=Array.from({length:37},(_,i)=>torus(i/36*TAU,w));
        molding('trim',path,.0015,[sgn,0,0]);
      }
      if(rally){
        for(let j=0;j<(coarse?18:36);j++){
          const ang=j/(coarse?18:36)*TAU;
          for(const row of [-1,1]){
            const map=(u,t)=>{const angle=ang+(u-.5)*.084+row*.026*t,axial=.5+row*(.07+.31*t),q=torus(angle,axial);return [q[0],cy+(q[1]-cy)*1.007,zc+(q[2]-zc)*1.007];};
            surface('trim',map,2,2,true);
          }
        }
      }
      if(!coarse&&!rally)for(let d=0;d<32;d++){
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
      if(!coarse)for(let j=0;j<16;j++){
        const a=j/16*TAU, y=cy+Math.sin(a)*rimRadius*.68,d=zc+Math.cos(a)*rimRadius*.68;
        plane('trim',Array.from({length:5},(_,i)=>[faceX, y+Math.sin(i/5*TAU)*.009,d+Math.cos(i/5*TAU)*.009]),[sgn,0,0]);
      }
      for(let j=0;j<(sport?5:v.spokes);j++){
        const n=sport?5:v.spokes,a=j/n*TAU;
        const q=(ang,r)=>[faceX+sgn*.008,cy+Math.sin(ang)*rimRadius*r,zc+Math.cos(ang)*rimRadius*r];
        if(sport){for(const side of [-1,1])plane('alloy',[q(a-.12,.24),q(a+.12,.27),q(a+side*.22+.035,.95),q(a+side*.22-.035,.95)],[sgn,0,0]);}
        else {const spread=Math.min(.30,2.1/v.spokes);plane(rally?'white':'alloy',[q(a-spread,.24),q(a+spread,.27),q(a+spread*.55,.95),q(a-spread*.28,.96)],[sgn,0,0]);}
        plane('chrome',[q(a+.016,.31),q(a+.060,.37),q(a+.078,.93),q(a+.048,.94)],[sgn,0,0]);
      }
      if(!coarse)for(let j=0;j<5;j++){
        const a=j/5*TAU;
        plane('chrome',Array.from({length:6},(_,i)=>[faceX+sgn*.012,cy+Math.sin(a)*rimRadius*.20+Math.sin(i/6*TAU)*.009,
          zc+Math.cos(a)*rimRadius*.20+Math.cos(i/6*TAU)*.009]),[sgn,0,0]);
      }
      wheel=[xc,cy,zc,z<0?4:3];
      box(sportBrake?'amber':'caliper',faceX-sgn*.005,cy+.019,zc+.155,.014,sportBrake?.155:.096,sportBrake?.063:.043);
    }
    return coarse?faces:material;
  }
  const previewCache=new Map();
  function previewMesh(index,upgrades=[]){
    const key=index+':'+['tires','brakes','aero'].filter(id=>upgrades.includes(id)).join(',');
    if(!previewCache.has(key))previewCache.set(key,build(M.MODELS[index],upgrades,true));
    return previewCache.get(key);
  }
  const materialColor=key=>lighting[key]?.[0]||'#888888';

  const VERTEX=`
    attribute vec3 aPos;
    attribute vec3 aNormal;
    attribute vec4 aWheel;
    uniform vec3 uRight, uUp, uForward;
    uniform mediump vec3 uCam;
    uniform float uZoom, uDepthOffset;
    uniform vec2 uDepthRange, uGroundSlope;
    uniform vec4 uWheelTurn;
    uniform vec2 uBodyLean;
    varying mediump vec3 vPos, vNormal;
    vec3 wheelTurn(vec3 p){
      if(aWheel.w<2.5)p.yz=mat2(uWheelTurn.x,-uWheelTurn.y,uWheelTurn.y,uWheelTurn.x)*p.yz;
      if(aWheel.w==2. || aWheel.w==4.)p.xz=mat2(uWheelTurn.z,uWheelTurn.w,-uWheelTurn.w,uWheelTurn.z)*p.xz;
      return p;
    }
    vec3 lean(vec3 p){
      float r=uBodyLean.x, t=uBodyLean.y;
      p.xy=mat2(cos(r),sin(r),-sin(r),cos(r))*p.xy;
      p.yz=mat2(cos(t),sin(t),-sin(t),cos(t))*p.yz;
      return p;
    }
    void main() {
      vec3 pos=aWheel.w>0. ? aWheel.xyz+wheelTurn(aPos-aWheel.xyz) : aPos;
      if(aWheel.w==0.)pos=lean(pos-vec3(0.,.36,0.))+vec3(0.,.36,0.);
      pos.y+=dot(pos.xz,uGroundSlope);
      vPos=pos;
      vNormal=aWheel.w>0. ? wheelTurn(aNormal) : lean(aNormal);
      float z=dot(pos,uForward)+uDepthOffset;
      gl_Position=vec4(vec2(dot(pos,uRight),dot(pos,uUp))*uZoom, uDepthRange.x*z-uDepthRange.y, z);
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
      uni=Object.fromEntries(['uRight','uUp','uForward','uCam','uZoom','uDepthOffset','uDepthRange','uGroundSlope','uWheelTurn','uBodyLean','uBase','uRough','uMetal','uGlow','uLivery','uExposure']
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
  function bodyLean(profile,options={}){
    const v=blueprint(M.MODELS[profile.model]),limit=v.travel?.048:.020;
    return [M.clamp(options.roll||0,-limit,limit),M.clamp(-(options.pitch||0),-limit*.45,limit*.45)];
  }
  function leanPoint(point,angles){
    const [r,t]=angles,[x,y,z]=point,h=y-.36;
    const a=x*Math.cos(r)-h*Math.sin(r),b=x*Math.sin(r)+h*Math.cos(r);
    return [a,b*Math.cos(t)-z*Math.sin(t)+.36,b*Math.sin(t)+z*Math.cos(t)];
  }
  function render(context,profile,at,scale,options={}){
    if((!options.roadProjection&&scale<32)||!init())return false;
    const model=modelOf(profile.model,profile.upgrades??[]);
    let visual=options.view||[-6,3,-7];
    if(Math.hypot(visual[0],visual[2])<.001)visual=[0,visual[1],.004];
    const projection=options.roadProjection,axis=unit(visual),camera=projection?visual:mul(axis,7.14);
    const forward=projection?projection.forward:mul(axis,-1);
    const right=projection?projection.right:unit(cross(forward,[0,1,0]));
    const up=projection?projection.up:unit(cross(right,forward));
    const depth=projection?projection.depth:7.14;
    const extent=projection?3.7+Math.min(5,5/Math.max(.7,depth-1.18)):3.30;
    // Keep the material/shader stable at all distances. Reduce only raster
    // resolution for small cars instead of switching to the flat mesh.
    const resolution=Math.min(canvas.width,Math.max(128,2**Math.ceil(Math.log2(Math.max(1,extent*scale*2)))));
    gl.useProgram(program);
    gl.viewport(0,0,resolution,resolution);
    gl.enable(gl.SCISSOR_TEST);gl.scissor(0,0,resolution,resolution);
    gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.disable(gl.SCISSOR_TEST);
    gl.uniform3fv(uni.uRight,right);gl.uniform3fv(uni.uUp,up);gl.uniform3fv(uni.uForward,forward);gl.uniform3fv(uni.uCam,camera);
    gl.uniform1f(uni.uDepthOffset,depth);
    gl.uniform2f(uni.uDepthRange,projection?1.002:1.012,projection?2.36:.48);
    gl.uniform2fv(uni.uGroundSlope,projection?projection.slope:[0,0]);
    gl.uniform1f(uni.uZoom,depth/extent);
    gl.uniform1f(uni.uExposure,options.exposure??1.19);
    const spin=options.spin??0,steer=options.steer??0;
    gl.uniform4f(uni.uWheelTurn,Math.cos(spin),Math.sin(spin),Math.cos(steer),Math.sin(steer));
    const lean=bodyLean(profile,options);
    gl.uniform2f(uni.uBodyLean,lean[0],lean[1]);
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
    context.drawImage(canvas,0,canvas.height-resolution,resolution,resolution,at[0]-extent*scale,at[1]-extent*scale,2*extent*scale,2*extent*scale);
    return true;
  }
  root.GarageRepublicCarRender={render,wheelRadius,blueprint,bodyProfile,bodyStations,build,previewMesh,materialColor,bodyLean,leanPoint};
})(globalThis);
