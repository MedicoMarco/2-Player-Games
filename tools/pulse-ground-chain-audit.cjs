/* Independent ground-jump recovery audit for authored beginner courses.
   Simulate from actual previous recovery states, not reset checkpoints.
   A successful variant must be grounded with a released input at its marker.
   Equivalent grounded states are deduplicated; visual rotation is irrelevant.
   This is a bounded sample, not a proof over all possible player inputs. */
'use strict';
const STEP=1/240;
function advance(ctx,l,start,end,press=Infinity){
 const p={...start,level:l};let remaining=0,pressed=false;
 for(let tick=0;tick<20000&&p.x<end&&!p.dead&&!p.win;tick++){
  if(!pressed&&p.x>=press){pressed=true;remaining=8;p.buffer=Math.max(p.buffer||0,5*STEP)}
  ctx.PulseCampaign.step(p,remaining>0,STEP);if(remaining)remaining--;
 }
 return p;
}
function audit(ctx,l,groups){
 let frontier=[ctx.PulseCampaign.fresh(l)],tested=0,passed=0,trapped=0,unsettled=0;const report=[];
 for(const g of groups){
  if(g.anchor<=frontier[0].x||g.end<=g.anchor)throw Error('Recovery groups not ordered');
  const next=new Map();let min=Infinity,window=Infinity,mandatory=false;
  for(const p of frontier){
   let successes=0,earliest=Infinity,latest=-Infinity;
   const no=advance(ctx,l,p,g.end);mandatory||=no.dead;
   const offsets=g.type==='pad'?[Infinity]:Array.from({length:49},(_,i)=>28+i*2);
   for(const off of offsets){
    tested++;const q=advance(ctx,l,p,g.end,g.type==='pad'?Infinity:g.anchor-off);
    if(q.dead||q.x<g.end||g.type==='pad'&&l.objects[q.pad]?.x!==g.anchor)continue;
    if(!q.on||q.support!==g.surface||q.held||q.buffer>0){unsettled++;continue;}
    successes++;passed++;if(Number.isFinite(off)){earliest=Math.min(earliest,off);latest=Math.max(latest,off)}
    const key=[q.x,q.y,q.vy,q.on,q.support,q.held,q.buffer,q.portalIndex,q.mode,q.speed,q.pad,q.orb,q.air,q.boost,q.rampSupport,q.gridRampSupport].join('|');
    if(!next.has(key))next.set(key,q);
   }
   if(!successes)trapped++;
   min=Math.min(min,successes);window=Math.min(window,g.type==='pad'?0:successes?(latest-earliest)/l.speed*1000:0);
  }
  report.push({section:g.section,anchor:g.anchor,incoming:frontier.length,minOptions:min,windowMs:Math.round(window),mandatory,...(g.type?{type:g.type}:{})});
  if(!next.size)throw Error('No recovery at '+g.anchor);
  frontier=[...next.values()];
 }
 const jumps=report.filter(g=>g.type!=='pad');
 return {tested,passed,trapped,unsettled,groups:report,minOptions:Math.min(...jumps.map(g=>g.minOptions)),minWindowMs:Math.min(...jumps.map(g=>g.windowMs)),mandatoryGroups:report.filter(g=>g.mandatory).length};
}
module.exports={audit};
