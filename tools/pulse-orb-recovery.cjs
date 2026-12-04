/* Ground, pad and ordinary orb recovery audit from actual preceding landings. */
'use strict';
const STEP=1/240;
function advance(ctx,l,start,end,presses){
 const p={...start,level:l};let remaining=0,k=0,activated=false;
 for(let tick=0;tick<20000&&p.x<end&&!p.dead&&!p.win;tick++){
  if(k<presses.length&&p.x>=presses[k]){k++;remaining=8;p.buffer=Math.max(p.buffer||0,5*STEP)}
  const prev=p.orb;ctx.PulseCampaign.step(p,remaining>0,STEP);if(p.orb!==prev)activated=true;if(remaining)remaining--;
 }
 return {p,activated};
}
function audit(ctx,l,groups){
 let frontier=[ctx.PulseCampaign.fresh(l)],tested=0,passed=0,trapped=0,unsettled=0,orbContacts=0,orbUnsafe=0;const report=[];
 for(const g of groups){
  const next=new Map();let min=Infinity,contacts=0,unsafe=0,successful=0,attempted=0;
  for(const p of frontier){
   let successes=0;
   const offsets=g.type==='pad'?[0]:g.type==='orb'?Array.from({length:25},(_,i)=>-48+i*4):Array.from({length:49},(_,i)=>-124+i*2);
   const leads=g.type==='orb'?g.leads:[null];
   for(const lead of leads)for(const off of offsets){
    const presses=g.type==='pad'?[]:lead===null?[g.anchor+off]:[g.anchor-lead,g.anchor+off];
    if(presses.some(x=>x<p.x)||presses.length===2&&presses[1]-presses[0]<16)continue;
    tested++;attempted++;const {p:q}=advance(ctx,l,p,g.end,presses);
    const contact=g.type==='orb'&&l.objects[q.orb]?.x===g.anchor;
    if(contact){contacts++;orbContacts++;if(q.dead||q.x<g.end){unsafe++;orbUnsafe++;}}
    if(q.dead||q.x<g.end||g.type!=='jump'&&l.objects[q[g.type]]?.x!==g.anchor)continue;
    if(!q.on||q.support!==g.surface||q.held||q.buffer>0){unsettled++;continue;}
    successes++;successful++;passed++;
    const key=[q.x,q.y,q.vy,q.on,q.support,q.held,q.buffer,q.portalIndex,q.mode,q.speed,q.pad,q.orb,q.air,q.boost,q.rampSupport,q.gridRampSupport].join('|');
    if(!next.has(key))next.set(key,q);
   }
   if(!successes)trapped++;min=Math.min(min,successes);
  }
  report.push({section:g.section,anchor:g.anchor,type:g.type,incoming:frontier.length,minOptions:min,attempted,successful,contacts,unsafe});
  if(!next.size)throw Error('No recovery at '+g.anchor);
  frontier=[...next.values()];
 }
 return {tested,passed,trapped,unsettled,orbContacts,orbUnsafe,groups:report};
}
module.exports={audit};
