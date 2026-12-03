/* Route-preserving orb placement: maximize minimum activation clearance. */
'use strict';
const fair=require('./pulse-fairness.cjs'),interaction=require('./pulse-interaction-audit.cjs'),local=require('./pulse-shortcut-repair.cjs');
const STEP=1/240,overlap=(a,b)=>a.x<b.x+b.w+3&&a.x+a.w>b.x-3&&a.y<b.y+b.h+3&&a.y+a.h>b.y-3;
function samples(ctx,level,actions,delay){
 const p=ctx.PulseCampaign.fresh(level),hits=new Map();
 for(let i=0;i<actions.length&&!p.dead&&!p.win;i++){
  const h=i>=delay?actions[i-delay]:0,oldOrb=p.orb,y=p.y,portal=p.portalIndex;
  if(h&&!p.held)p.buffer=Math.max(p.buffer||0,5*STEP);
  ctx.PulseCampaign.step(p,!!h,STEP);
  if(p.orb!==oldOrb&&p.orb>=0&&!hits.has(p.orb)&&portal===p.portalIndex)hits.set(p.orb,{tick:i,x:p.x+(p.size??32)/2,y:y+(p.size??32)/2,radius:p.size===20?43:49});
 }
 return {win:p.win,hits};
}
function clearance(o,points){return Math.min(...points.map(p=>(p.radius??49)-Math.hypot(p.x-o.x-o.w/2,p.y-o.y-o.h/2)))}
function options(level,o,points,phrase){
 const section=level.sections.find(s=>o.x>=s.start&&o.x<s.end);
 if(!section)return [];
 const out=[],seen=new Set(),add=(x,y)=>{
  const k=x+':'+y;if(seen.has(k))return;seen.add(k);
  if(Math.abs(x-o.x)>32||Math.abs(y-o.y)>32||x<section.start+64||x+o.w>section.end-64||y<62||y+o.h>364)return;
  if(phrase&&(x<phrase.start||x+o.w>phrase.end))return;
  const n={...o,x,y};if(level.objects.some(q=>q!==o&&overlap(n,q)))return;
  out.push(n);
 };
 const cx=points.reduce((n,p)=>n+p.x,0)/points.length,cy=points.reduce((n,p)=>n+p.y,0)/points.length;
 const snap=v=>Math.round(v/4)*4;
 for(const dx of [-16,-8,0,8,16])for(const dy of [-16,-8,0,8,16])add(snap(cx-o.w/2)+dx,snap(cy-o.h/2)+dy);
 for(const dx of [-16,-8,0,8,16])for(const dy of [-16,-8,0,8,16])add(o.x+dx,o.y+dy);
 return out.filter(n=>n.x!==o.x||n.y!==o.y).sort((a,b)=>clearance(b,points)-clearance(a,points)||Math.hypot(a.x-o.x,a.y-o.y)-Math.hypot(b.x-o.x,b.y-o.y));
}
function optimize(ctx,base,tuned,{maxMoves=4}={}){
 let level=base,t=tuned,attempted=0;
 const changes=[],skipped=[];
 for(const object of base.objects.filter(o=>o.type==='orb')){
  if(changes.length>=maxMoves)break;
  const index=level.objects.indexOf(object);if(index<0)continue;
  const refs=Array.from({length:t.certificate.lag+1},(_,delay)=>samples(ctx,level,t.actions,delay));
  if(refs.some(r=>!r.win))throw Error('Orb positioning needs valid references');
  const points=refs.map(r=>r.hits.get(index));
  if(points.some(p=>!p)){skipped.push({x:object.x,y:object.y,reason:'not-used-in-all-references'});continue}
  const before=clearance(object,points),phrase=t.report.groundPhrases.find(p=>object.x>=p.start&&object.x<p.end);
  const candidates=options(level,object,points,phrase).filter(o=>clearance(o,points)>=before+2).slice(0,8);
  const originalActivations=refs.map((_,d)=>interaction.activations(ctx,level,t.actions,d));
  const selected=t.audit.probes.filter(p=>p.delta===-2).map(({tick,section,x,mode})=>({tick,section,x,mode}));
  const prior=fair.shortcuts(ctx,level,t.actions,t.trace),keys=new Set(prior.sections.flatMap(s=>s.possibleBypasses.map(p=>s.section+':'+p)));
  for(const candidate of candidates){
   attempted++;
   const next={...level,objects:level.objects.map(o=>o===object?candidate:o).sort((a,b)=>a.x-b.x)};
   const ni=next.objects.indexOf(candidate);
   const newRefs=refs.map((_,d)=>samples(ctx,next,t.actions,d));
   if(newRefs.some((r,d)=>!r.win||r.hits.get(ni)?.tick!==points[d].tick))continue;
   const newActs=refs.map((_,d)=>interaction.activations(ctx,next,t.actions,d));
   const signature=(l,r)=>[...r.used.entries()].map(([i,tick])=>[l.objects[i],tick]);
   if(newActs.some((r,d)=>{const a=signature(level,originalActivations[d]),b=signature(next,r);return !r.win||a.length!==b.length||a.some(([o,tick],i)=>(o===object?candidate:o)!==b[i][0]||tick!==b[i][1])}))continue;
   const trace=fair.trace(ctx,next,t.actions);
   if(!trace.win||trace.states.length!==t.trace.states.length||trace.states.some((p,i)=>{const q=t.trace.states[i];return p.x!==q.x||p.y!==q.y||p.vy!==q.vy||p.mode!==q.mode||p.on!==q.on}))continue;
   const audit=fair.audit(ctx,next,t.actions,trace,selected);
   if(t.audit.probes.some(p=>p.win&&!audit.probes.some(q=>q.tick===p.tick&&q.delta===p.delta&&q.win)))continue;
   const after=fair.shortcuts(ctx,next,t.actions,trace);
   if(after.sections.some(s=>s.possibleBypasses.some(p=>!keys.has(s.section+':'+p))))continue;
   if([0,1].some(h=>fair.run(ctx,next,Array(t.actions.length).fill(h)).win))continue;
   // If the original orb was reference-dependent, keep it that way.
   const oldMuted=interaction.disabled(level,index),newMuted=interaction.disabled(next,ni);
   if(refs.some((_,d)=>!fair.run(ctx,oldMuted,t.actions,d).win&&fair.run(ctx,newMuted,t.actions,d).win))continue;
   const actual=clearance(candidate,newRefs.map(r=>r.hits.get(ni)));
   if(actual<before+2)continue;
   changes.push({from:{x:object.x,y:object.y},to:{x:candidate.x,y:candidate.y},beforeClearance:Math.round(before*100)/100,afterClearance:Math.round(actual*100)/100,activationTicks:points.map(p=>p.tick)});
   level=next;t={...t,trace,audit,certificate:{...t.certificate,objects:next.objects,practiceStarts:trace.practiceStarts,practiceGuide:trace.practiceGuide},report:local.reportFor(next,t.report,trace)};
   break;
  }
 }
 return {level,tuned:t,placement:{attempted,moved:changes.length,changes,skipped,metric:'minimum observed activation clearance in pixels',scope:'all-reference-active orbs'}};
}
module.exports={optimize,samples,clearance};
