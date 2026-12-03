/* Bounded deterministic route search for arbitrary authored geometry.
   A candidate survives every requested input delay simultaneously.
   Search exhaustion is NOT a proof of impossibility. */
'use strict';
const STEP=1/240,fair=require('./pulse-fairness.cjs');
function integer(n,min,max,name){if(!Number.isInteger(n)||n<min||n>max)throw Error('Route search: invalid '+name);return n}
function options(raw={}){
 if(!raw||typeof raw!=='object'||Array.isArray(raw))throw Error('Route search: invalid options');
 return {width:integer(raw.width??48,8,256,'width'),budget:integer(raw.budget??12000000,1,80000000,'budget'),strides:(raw.strides??[12,8,4]).map(n=>integer(n,2,24,'stride')),candidates:integer(raw.candidates??12,1,32,'candidates')};
}
function bodyKey(p,precision){
 const q=(v,unit)=>Math.round((v??0)/unit);
 return [p.mode,p.primaryMode??'',q(p.y,precision),q(p.vy,precision*7),p.on?1:0,p.gravity??1,p.size??32,p.orb,p.pad,q(p.support,1),p.support==null?0:1,+!!p.rampSupport,+!!p.gridRampSupport,q(p.boost,STEP),q(p.dash,STEP),q(p.buffer,STEP),+!!p.held,p.portalIndex,p.objectStart??0].join(',');
}
function stateKey(node,precision){
 return node.history+'|'+node.ps.map(p=>bodyKey(p,precision)+(p.dual?'/'+bodyKey(p.dual,precision):'')).join('|');
}
function unpack(node){const route=[];for(let n=node;n.parent;n=n.parent)route.push([n.h,n.n]);return fair.encode(fair.decode(route.reverse()))}
function copy(p){return {...p,...(p.dual?{dual:{...p.dual}}:{})}}
function search(ctx,level,lag,raw={}){
 const opt=options(raw),strides=opt.strides;
 if(!strides.length||strides.length>5)throw Error('Route search: provide 1..5 strides');
 integer(lag,0,8,'lag');
 const {fresh,step}=ctx.PulseCampaign,mask=(1<<(lag+1))-1;
 const maxTicks=Math.ceil(level.end/Math.min(...level.sections.map(s=>s.speed))/STEP)+32;
 const report={simulatedTicks:0,expanded:0,attempts:[],budget:opt.budget,exhaustive:false};
 const routes=[],seen=new Set();
 const emit=n=>{const route=unpack(n),sig=JSON.stringify(route);if(!seen.has(sig)){seen.add(sig);routes.push(route)}};
 // Different ranking preferences avoid committing to one style of movement.
 const strategies=['balanced','surface','air'];
 const flight=new Set(['ship','wave','ufo','swing']);
 function scoreBody(p,strategy){
  const m=p.primaryMode??p.mode,mid=p.y+(p.size??32)/2,gravity=p.gravity??1;
  if(flight.has(m))return Math.abs(mid-213)*.025+Math.abs(p.vy)*.003;
  if(m==='ball'||m==='spider')return (p.on?0:2)+Math.abs(p.vy)*.002;
  const target=gravity===-1?70:356;
  return strategy==='air'?Math.abs(mid-(gravity===-1?135:285))*.025:Math.abs(mid-target)*(strategy==='surface'?.045:.012)+(p.on?0:.4);
 }
 function rank(n,strategy){
  const ps=n.ps,p=ps[0],ys=ps.map(q=>q.y),spread=Math.max(...ys)-Math.min(...ys);
  let cost=ps.reduce((a,q)=>a+scoreBody(q,strategy)+(q.dual?scoreBody(q.dual,strategy):0),0)/ps.length;
  cost+=spread*.025;
  if(p.dual){const y=ps.map(q=>q.dual?.y??p.y);cost+=(Math.max(...y)-Math.min(...y))*.025}
  // Prefer a stable route with real control transitions over constant input.
  return cost+n.changes*.005+(n.used===3?0:.2);
 }
 for(let attempt=0;attempt<strides.length&&routes.length<opt.candidates;attempt++){
  const stride=strides[attempt],strategy=strategies[attempt%strategies.length],start=report.simulatedTicks;
  const limit=Math.floor((opt.budget-start)/(strides.length-attempt)),precision=Math.max(2,stride/3);
  let beam=[{ps:Array.from({length:lag+1},()=>fresh(level)),history:0,parent:null,changes:0,used:0}],status='tick-limit',at=0,localExpanded=0;
  for(;at<maxTicks&&beam.length;at+=stride){
   const map=new Map();let exhausted=false;
   for(const node of beam){
    for(const h of [0,1]){
     const ps=node.ps.map(copy);let history=node.history,ok=true,n=0;localExpanded++;report.expanded++;
     for(;n<stride;n++){
      history=((history<<1)|h)&mask;
      for(let delay=0;delay<ps.length;delay++){
       if(report.simulatedTicks-start>=limit||report.simulatedTicks>=opt.budget){exhausted=true;ok=false;break}
       const p=ps[delay],held=!!((history>>delay)&1);
       if(held&&!p.held)p.buffer=Math.max(p.buffer||0,5*STEP);
       step(p,held,STEP);report.simulatedTicks++;
       if(p.dead){ok=false;break}
      }
      if(!ok)break;
      if(ps.every(p=>p.win)){n++;break}
     }
     if(exhausted)break;if(!ok)continue;
     const a={ps,history,parent:node,h,n,changes:node.changes+(h!==+(node.ps[0].held)?1:0),used:node.used|(1<<h)};
     if(ps.every(p=>p.win)){
      if(a.used===3){emit(a);status='found'}
      continue;
     }
     const k=stateKey(a,precision)+'|'+a.used,previous=map.get(k);
     if(!previous||rank(a,strategy)<rank(previous,strategy))map.set(k,a);
    }
    if(exhausted||routes.length>=opt.candidates)break;
   }
   if(routes.length>=opt.candidates||routes.length&&status==='found'){status='found';break}
   if(exhausted){status='budget-exhausted';break}
   beam=[...map.values()].sort((a,b)=>rank(a,strategy)-rank(b,strategy)).slice(0,opt.width);
   if(!beam.length){status='frontier-empty';break}
  }
  report.attempts.push({stride,strategy,status,simulatedTicks:report.simulatedTicks-start,expanded:localExpanded,frontier:beam.length});
 }
 return {routes,report:{...report,candidates:routes.length}};
}
module.exports={search,options};
