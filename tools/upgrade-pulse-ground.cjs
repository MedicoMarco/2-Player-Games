/* Ground architecture pass. Authored candidate shapes are placed against the
 * entire certified trajectory envelope, then replayed with real physics. */
'use strict';
function upgrade(ctx){
 const {LEVELS,fresh,step,STEP}=ctx.PulseCircuit,F=372,T=32;
 const air=m=>['ship','wave','ufo'].includes(m);
 const overlap=(a,b)=>a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y;
 function input(p,h){if(h&&!p.held)p.buffer=Math.max(p.buffer||0,STEP*5);step(p,!!h,STEP)}
 function run(l,actions,delay=0,collect=false){
  const p=fresh(l),trace=[],guide=[],starts={},used=new Set();let ci=1,last=false;
  for(let i=0;i<actions.length&&!p.dead&&!p.win;i++){
   const h=i>=delay?actions[i-delay]:0,old=p.orb;input(p,h);
   if(p.orb!==old&&p.orb>=0)used.add(p.orb);
   trace.push({x:p.x,y:p.y,on:p.on,mode:p.mode});
   if(collect){
    while(ci<l.checkpoints.length&&p.x>=l.checkpoints[ci]){const {level,...state}=p;starts[l.checkpoints[ci++]]={tick:i+1,state}}
    if(air(p.mode)){if(i%24===0)guide.push({x:Math.round(p.x+16),y:Math.round(p.y+16),kind:'flight'})}
    else if(h&&!last)guide.push({x:Math.round(p.x+16),y:Math.round(p.y+16),kind:'press'});
   }last=h;
  }
  return {p,trace,guide,starts,used};
 }
 const data=[],report=[];
 for(const [li,l] of LEVELS.entries()){
  const v=ctx.PulseVerified.levels[li];if(v.groundRevision)throw Error('Already upgraded '+l.name);
  const actions=v.route.flatMap(([h,n])=>Array(n).fill(h)),env=[];
  for(let delay=0;delay<=v.lag;delay++){
   const r=run(l,actions,delay);if(!r.p.win)throw Error('Baseline '+l.name+' delay '+delay);
   for(const [i,p] of r.trace.entries()){
    if(!env[i])env[i]={x:p.x,lo:p.y,hi:p.y+T};
    else{env[i].lo=Math.min(env[i].lo,p.y);env[i].hi=Math.max(env[i].hi,p.y+T)}
   }
  }
  const geo=v.objects.map(o=>({...o})),sections=[],margin=li<3?17:li<7?14:11;
  function envelope(x,w){
   let a=0,b=env.length;while(a<b){const m=(a+b)>>1;if(env[m].x+T<x-3)a=m+1;else b=m}
   let lo=Infinity,hi=-Infinity;
   for(let i=a;i<env.length&&env[i].x<=x+w+3;i++){lo=Math.min(lo,env[i].lo);hi=Math.max(hi,env[i].hi)}
   return {lo,hi};
  }
  function clearance(o){const {lo,hi}=envelope(o.x,o.w);return Math.max(lo-o.y-o.h,o.y-hi)}
  function valid(o){return o.y>=54&&o.y+o.h<=F&&clearance(o)>=margin&&!geo.some(g=>overlap(o,g))&&!geo.some(g=>g.type==='orb'&&Math.abs(g.x-o.x)<112)&&!geo.some(g=>g.type==='pad'&&Math.abs(g.x-o.x)<64)}
  for(const [si,sec] of l.sections.entries()){
   if(air(sec.mode))continue;
   const placed=[],candidates=[],base=geo.filter(o=>o.type==='block'&&o.x>=sec.start&&o.x+o.w<=sec.end);
   // Each pattern has an actual collision purpose: floor/ledge jump, a low
   // ceiling restricting the jump arc, or a mid-air obstacle to steer around.
   for(let x=sec.start+6*T;x+2*T<sec.end-5*T;x+=16){
    if(!l.gaps.some(g=>x<g.x+g.w&&x+T>g.x)){
     const spike={type:'spike',direction:'up',x,w:T,h:24,y:F-24,groundFeature:'floor-tooth'};
     if(valid(spike)&&clearance(spike)<=55)candidates.push(spike);
    }
    const {lo}=envelope(x,64);
    if(lo>=245){
     const y=Math.floor((lo-margin-36)/4)*4,beam={type:'hazard',x,w:64,h:36,y,side:'top',groundFeature:'low-arch'};
     if(valid(beam))candidates.push(beam);
    }
    const {lo:sl,hi:sh}=envelope(x,T);
    for(const y of [Math.floor((sl-margin-T)/4)*4,Math.ceil((sh+margin)/4)*4]){
     const saw={type:'saw',x,w:T,h:T,y,groundFeature:'suspended-saw'};
     if(y>=110&&y<=F-64&&valid(saw))candidates.push(saw);
    }
   }
   for(const b of base){
    for(let x=b.x+4;x+T<=b.x+b.w-4;x+=T){
     if(x<sec.start+5*T||x>sec.end-5*T)continue;
     const o={type:'spike',direction:'up',x,w:T,h:24,y:b.y-24,groundFeature:'ledge-tooth'};
     if(valid(o)&&clearance(o)<=65)candidates.push(o);
    }
   }
   const recipes=sec.mode==='robot'?['low-arch','ledge-tooth','suspended-saw','floor-tooth']:['floor-tooth','low-arch','ledge-tooth','suspended-saw'];
   const n=li<3?2:3;
   for(let k=0;k<n;k++){
    const target=sec.start+(k+1)/(n+1)*(sec.end-sec.start),kind=recipes[(si+k+li)%4];
    const rank=o=>Math.abs(o.x-target)*.16+Math.abs(clearance(o)-margin)+(o.groundFeature===kind?0:80);
    const sorted=candidates.filter(o=>valid(o)&&placed.every(p=>Math.abs(p.x-o.x)>=6*T)&&!placed.some(p=>p.groundFeature===o.groundFeature)).sort((a,b)=>rank(a)-rank(b)||a.x-b.x||a.y-b.y);
    if(sorted.length){geo.push(sorted[0]);placed.push(sorted[0])}
   }
   sections.push({section:si,mode:sec.mode,features:placed.map(o=>o.groundFeature)});
  }
  geo.sort((a,b)=>a.x-b.x);
  const candidate={...l,objects:geo,practiceStarts:null},orbIndices=geo.map((o,i)=>o.phrase==='verified-orb'?i:-1).filter(i=>i>=0);
  let cert=null;for(let delay=0;delay<=v.lag;delay++){const r=run(candidate,actions,delay,delay===0);if(!r.p.win)throw Error('Ground upgrade failed '+l.name+' delay '+delay+' x='+r.p.x);if(!orbIndices.every(i=>r.used.has(i)))throw Error('Orb lost '+l.name);if(delay===0)cert=r}
  const features=sections.reduce((s,q)=>s+q.features.length,0);if(!features)throw Error('No ground features '+l.name);
  data.push({...v,objects:geo,practiceStarts:cert.starts,practiceGuide:cert.guide,groundRevision:1});
  report.push({name:l.name,sections,features});
 }
 return {data,report};
}
module.exports=upgrade;
if(require.main===module){
 const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),root=path.join(__dirname,'..'),ctx=vm.createContext({});ctx.window=ctx;
 for(const n of ['architecture','level-layouts','verified-layouts','campaign','game'])vm.runInContext(fs.readFileSync(path.join(root,'pulse-circuit',n+'.js'),'utf8'),ctx);
 const {data,report}=upgrade(ctx);console.log(JSON.stringify(report,null,2));
 fs.writeFileSync(path.join(root,'pulse-circuit','verified-layouts.js'),"/* Certified vertical campaign, orb courses, flight and ground features. */\n(function(root){'use strict';\nconst verified="+JSON.stringify(data)+";\nroot.PulseVerified={levels:verified};\n})(typeof window==='object'?window:globalThis);\n");
}
