/* Every interactive object must be used and make a measurable difference.
Counterfactuals are bounded reference-route tests, not proofs of uniqueness. */
'use strict';
const fair=require('./pulse-fairness.cjs'),STEP=1/240;
function tick(ctx,p,h){if(h&&!p.held)p.buffer=Math.max(p.buffer||0,5*STEP);ctx.PulseCampaign.step(p,!!h,STEP)}
function signature(p){return JSON.stringify([p.mode,p.primaryMode??null,p.dual?.mode??null,p.speed,p.size??32,p.gravity??1]);}
function scan(ctx,level,actions,lag){
 const targets=level.objects.flatMap((o,i)=>['orb','pad'].includes(o.type)?[{index:i,x:o.x,type:o.type,effect:o.effect??'normal'}]:[]);
 const observed=new Map(targets.map(o=>[o.index,[]])),runs=[];
 for(let delay=0;delay<=lag;delay++){
  const p=ctx.PulseCampaign.fresh(level),seen=new Set(),crossings=[];
  for(let i=0;i<actions.length&&!p.dead&&!p.win;i++){
   const prev=p.portalIndex,old=signature(p),beforeY=p.y,held=i>=delay&&!!actions[i-delay];
   tick(ctx,p,held);
   for(const body of [p,p.dual])if(body)for(const type of ['orb','pad']){const j=body[type];if(observed.has(j)&&level.objects[j]?.type===type)seen.add(j);}
   for(let j=prev;j<p.portalIndex;j++){const q=level.portals[j];if(j>0)crossings.push({index:j,effect:old!==signature(p)||q.teleportY!==undefined&&Math.abs(p.y-beforeY)>1});}
  }
  for(const j of seen)observed.get(j).push(delay);
  runs.push({delay,win:!!p.win,crossings});
 }
 const interactions=targets.map(o=>{
  const disabled={...level,objects:level.objects.map((q,j)=>j===o.index?{...q,type:'deco'}:q)};
  const without=Array.from({length:lag+1},(_,delay)=>{const r=fair.run(ctx,disabled,actions,delay);return {delay,win:r.win,dead:r.p.dead,x:Math.round(r.p.x)};});
  return {...o,activatedOn:observed.get(o.index),without,passed:observed.get(o.index).length===lag+1&&without.every(r=>!r.win&&r.dead)};
 });
 const tr=fair.trace(ctx,level,actions);
 const portals=level.portals.slice(1).map((q,i)=>{
  const index=i+1,at=tr.states.findIndex(p=>p.portalIndex>index),old=tr.states[at-1],end=level.portals[index+1]?.x??level.end;
  const challenges=[...level.objects,...(level.movingHazards??[]),...(level.movingPlatforms??[])].filter(o=>o.type!=='deco'&&o.x>=q.x&&o.x<end).length+(level.gaps??[]).filter(o=>o.x>=q.x&&o.x<end).length;
  const effective=runs.every(r=>r.crossings.some(c=>c.index===index&&c.effect));
  let withoutReaches=null;
  if(old){const disabled={...level,portals:level.portals.map((p,j)=>j===index?{x:p.x,mode:old.mode,speed:old.speed,reset:false}:p)};
   const r=fair.run(ctx,disabled,actions,0,old,at-1,end-2);withoutReaches=r.reached;
  }
  return {index,x:q.x,mode:q.mode,kind:q.kind,size:q.size??null,effective,challenges,withoutReaches,passed:effective&&challenges>0};
 });
 return {passed:runs.every(r=>r.win)&&interactions.every(o=>o.passed)&&portals.every(p=>p.passed),interactions,portals,delays:lag+1,scope:'per-object removal, portal state and subsequent challenge; reference inputs only',exhaustive:false};
}
module.exports={scan};
