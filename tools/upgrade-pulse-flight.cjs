/* Offline authoring pass: add genuinely collidable teeth, floating saws and islands to certified flight corridors. */
'use strict';
function upgrade(ctx){
 const {LEVELS,fresh,step}=ctx.PulseCampaign,STEP=1/240,F=372,S=32,TOP=54;
 const air=m=>['ship','wave','ufo'].includes(m);
 function input(p,h){if(h&&!p.held)p.buffer=Math.max(p.buffer||0,STEP*5);step(p,!!h,STEP)}
 function run(l,actions,delay=0,collect=false){
  const p=fresh(l),trace=[],guide=[],starts={},used=new Set();let ci=1,last=false;
  for(let i=0;i<actions.length&&!p.dead&&!p.win;i++){
   const h=i>=delay?actions[i-delay]:0,old=p.orb;input(p,h);
   if(p.orb!==old&&p.orb>=0)used.add(p.orb);
   trace.push({x:p.x,y:p.y});
   if(collect){
    while(ci<l.checkpoints.length&&p.x>=l.checkpoints[ci]){const {level,...state}=p;starts[l.checkpoints[ci++]]={tick:i+1,state}}
    if(air(p.mode)){if(i%24===0)guide.push({x:Math.round(p.x+16),y:Math.round(p.y+16),kind:'flight'})}
    else if(h&&!last)guide.push({x:Math.round(p.x+16),y:Math.round(p.y+16),kind:'press'});
   }last=h;
  }
  return {p,trace,guide,starts,used};
 }
 const overlap=(a,b)=>a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y;
 const data=[],report=[];
 for(const [li,l] of LEVELS.entries()){
  const v=ctx.PulseVerified.levels[li];if(v.flightRevision)throw Error('Already upgraded '+l.name);
  const actions=v.route.flatMap(([h,n])=>Array(n).fill(h)),env=[];
  for(let delay=0;delay<=v.lag;delay++){
   const r=run(l,actions,delay);if(!r.p.win)throw Error('Baseline '+l.name+' delay '+delay);
   for(const [i,p] of r.trace.entries()){
    if(!env[i])env[i]={x:p.x,lo:p.y,hi:p.y+S};
    else{env[i].lo=Math.min(env[i].lo,p.y);env[i].hi=Math.max(env[i].hi,p.y+S)}
   }
  }
  const geometry=v.objects.map(o=>({...o})),sections=[],margin=li<3?28:li<6?23:li<9?19:15;
  function envelope(x,w){
   let a=0,b=env.length;while(a<b){const m=(a+b)>>1;if(env[m].x+S<x-4)a=m+1;else b=m}
   let lo=Infinity,hi=-Infinity;
   for(let i=a;i<env.length&&env[i].x<=x+w+4;i++){lo=Math.min(lo,env[i].lo);hi=Math.max(hi,env[i].hi)}
   return {lo,hi};
  }
  function clearance(o){
   const {lo,hi}=envelope(o.x,o.w);
   return Math.max(lo-(o.y+o.h),o.y-hi);
  }
  function valid(o){return o.y>=TOP&&o.y+o.h<=F&&clearance(o)>=margin&&!geometry.some(g=>overlap(o,g))}
  for(const [si,sec] of l.sections.entries()){
   if(!air(sec.mode))continue;
   const placed=[],base=geometry.filter(o=>o.type==='hazard'&&o.x>=sec.start+4*S&&o.x+o.w<=sec.end-4*S);
   // Three distinct structural vocabulary elements, spaced across the chapter.
   const recipes=sec.mode==='ship'?['saw','teeth','island','saw']:sec.mode==='wave'?['teeth','island','teeth','saw']:['island','saw','teeth','saw'];
   const n=li<3?3:4;
   for(let k=0;k<n;k++){
    const kind=recipes[(k+(si+li)%recipes.length)%recipes.length],target=sec.start+(k+1)/(n+1)*(sec.end-sec.start),choices=[];
    if(kind==='teeth'){
     for(const g of base){
      if(g.side!=='top'&&g.side!=='bottom')continue;
      const down=g.side==='top',h=li<3?20:26;
      for(let x=g.x+8;x+S<=g.x+g.w-4;x+=S){
       if(Math.abs(x-target)>440)continue;
       const o={type:'spike',direction:down?'down':'up',x,w:S,h,y:down?g.y+g.h:g.y-h,flightFeature:'teeth'};
       if(valid(o))choices.push(o);
      }
     }
    }else{
     const w=kind==='island'?48:S,h=kind==='island'?20:S;
     for(let x=Math.ceil((target-280)/16)*16;x<=target+280;x+=16){
      if(x<sec.start+5*S||x+w>sec.end-5*S)continue;
      const {lo,hi}=envelope(x,w);
      for(const side of ['top','bottom']){
       // A floating island or saw hangs in the playable opening, never inside a wall.
       const y=side==='top'?Math.floor((lo-margin-h)/4)*4:Math.ceil((hi+margin)/4)*4;
       const o={type:kind==='island'?'hazard':'saw',x,y,w,h,flightFeature:kind,...(kind==='island'?{side:'island',style:l.architecture}:{})};
       if(valid(o))choices.push(o);
      }
     }
    }
    const last=placed.at(-1),rank=o=>Math.abs(o.x-target)*.16+Math.abs(clearance(o)-margin)-((k+si+li)%2===0&&o.y<194?8:0);
    choices.sort((a,b)=>rank(a)-rank(b)||a.x-b.x||a.y-b.y);
    const chosen=choices.find(o=>placed.every(p=>Math.abs(p.x-o.x)>=S*4)&&(!last||o.x>last.x+S*3));
    if(chosen){geometry.push(chosen);placed.push(chosen)}
   }
   if(placed.length<2)throw Error('Too few flight features '+l.name+' section '+si);
   sections.push({section:si,mode:sec.mode,features:placed.map(o=>o.flightFeature)});
  }
  geometry.sort((a,b)=>a.x-b.x);
  const candidate={...l,objects:geometry,practiceStarts:null};
  let cert=null;for(let delay=0;delay<=v.lag;delay++){
   const r=run(candidate,actions,delay,delay===0);if(!r.p.win)throw Error('Flight upgrade failed '+l.name+' delay '+delay+' x='+r.p.x);
   const orbIndices=geometry.map((o,i)=>o.phrase==='verified-orb'?i:-1).filter(i=>i>=0);
   if(!orbIndices.every(i=>r.used.has(i)))throw Error('Orb lost '+l.name);
   if(delay===0)cert=r;
  }
  data.push({...v,objects:geometry,practiceStarts:cert.starts,practiceGuide:cert.guide,flightRevision:1});
  report.push({name:l.name,sections,features:sections.reduce((s,q)=>s+q.features.length,0)});
 }
 return {data,report};
}
module.exports=upgrade;
if(require.main===module){
 const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),root=path.join(__dirname,'..'),ctx=vm.createContext({});ctx.window=ctx;
 for(const n of ['architecture','level-layouts','verified-layouts','campaign'])vm.runInContext(fs.readFileSync(path.join(root,'pulse-circuit',n+'.js'),'utf8'),ctx);
 const {data,report}=upgrade(ctx);console.log(JSON.stringify(report,null,2));
 fs.writeFileSync(path.join(root,'pulse-circuit','verified-layouts.js'),"/* Certified vertical campaign, orb courses and flight features. */\n(function(root){'use strict';\nconst verified="+JSON.stringify(data)+";\nroot.PulseVerified={levels:verified};\n})(typeof window==='object'?window:globalThis);\n");
}
