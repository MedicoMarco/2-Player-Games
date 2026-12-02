/* Local shortcut repair: place a small supported hazard only if it preserves
 the full delayed route and measured timing quality. No mutation of input level. */
'use strict';
const fair=require('./pulse-fairness.cjs'),STEP=1/240;
const overlap=(a,b,pad=0)=>a.x<b.x+b.w+pad&&a.x+a.w>b.x-pad&&a.y<b.y+b.h+pad&&a.y+a.h>b.y-pad;
const count=a=>a.sections.reduce((n,s)=>n+s.possibleBypasses.length,0);
function alternative(ctx,level,tuned,section,policy){
 const s=level.sections[section],start=tuned.trace.states.findIndex(p=>p.x>=s.start);
 if(start<0)return [];
 const p={...tuned.trace.states[start],level},states=[];
 const period=Number(policy.slice(9));
 for(let i=0;i<tuned.actions.length-start&&!p.dead&&!p.win&&p.x<s.end;i++){
  const h=policy==='hold'||(policy!=='release'&&i%period<Math.ceil(period/2));
  if(h&&!p.held)p.buffer=Math.max(p.buffer||0,STEP*5);
  ctx.PulseCampaign.step(p,h,STEP);
  if(!p.dead)states.push({...p});
 }
 return states;
}
function candidates(ctx,level,tuned,section,policy,witnessStates=null){
 const s=level.sections[section],air=['ship','wave','ufo'].includes(s.mode),out=[],seen=new Set();
 const states=witnessStates??alternative(ctx,level,tuned,section,policy);
 // Prefer the greatest vertical separation from the certified route.
 const start=tuned.trace.states.findIndex(p=>p.x>=s.start);
 const ranked=states.map((p,i)=>({p,d:Math.abs(p.y-(tuned.trace.states[start+i+1]?.y??p.y))})).sort((a,b)=>b.d-a.d);
 function add(o,base){
  const key=[o.type,o.x,o.y].join(':');
  if(seen.has(key)||o.x<s.start+96||o.x+o.w>s.end-96||o.y<54||o.y+o.h>372)return;
  seen.add(key);
  if(level.objects.some(q=>q!==base&&overlap(o,q,4)))return;
  out.push(o);
 }
 for(const {p,d} of ranked){
  if(d<34||out.length>=48)break;
  const x=Math.round((p.x+4)/8)*8;
  if(air){
   add({type:'saw',x,y:Math.round((p.y+4)/8)*8,w:24,h:24,side:'island',style:level.architecture,repair:true});
  }else{
   if(!level.gaps.some(g=>x<g.x+g.w&&x+32>g.x)&&p.y+32>342)add({type:'spike',x,y:342,w:32,h:30,repair:true});
   for(const b of level.objects){
    if(b.type!=='block'||x<b.x||x+32>b.x+b.w||p.y+32<b.y-30||p.y>b.y)continue;
    add({type:'spike',x,y:b.y-30,w:32,h:30,repair:true},b);
   }
   // A suspended saw is a fallback when a bypass jumps over architecture.
   add({type:'saw',x,y:Math.round((p.y+4)/8)*8,w:24,h:24,repair:true});
  }
 }
 return out.slice(0,48);
}
function reportFor(level,report,t){
 return {...report,objects:level.objects.length,elevatedTicks:t.elevatedTicks,rampContactTicks:t.rampContactTicks,flightRange:t.flightRange,checkpoints:Object.keys(t.practiceStarts).length,
 groundPhrases:report.groundPhrases.map(p=>{const states=t.states.filter(s=>s.x>=p.start&&s.x<=p.end),inside=i=>i>=0&&level.objects[i]?.x>=p.start&&level.objects[i]?.x<p.end;return {...p,objectCount:level.objects.filter(o=>o.x>=p.start&&o.x<p.end).length,referenceOrbUsed:states.some(s=>inside(s.orb)),referencePadUsed:states.some(s=>inside(s.pad))}}),
 flightPhrases:report.flightPhrases.map(p=>{const obs=level.objects.filter(o=>o.x>=p.start&&o.x<p.end);return {...p,objects:obs.length,saws:obs.filter(o=>o.type==='saw').length,islands:obs.filter(o=>o.side==='island').length}})};
}
function repair(ctx,base,tuned,{maxRepairs=4,minTimingPass=.7}={}){
 let level=base,t=tuned,scan=fair.shortcuts(ctx,level,t.actions,t.trace),attempted=0;
 const before=count(scan),changes=[];
 for(let round=0;round<maxRepairs&&count(scan)>0;round++){
  let accepted=false;
  for(const section of scan.sections.filter(s=>s.possibleBypasses.length)){
   for(const policy of section.possibleBypasses){
    for(const o of candidates(ctx,level,t,section.section,policy)){
     attempted++;
     const next={...level,objects:[...level.objects,o].sort((a,b)=>a.x-b.x)};
     if(!fair.run(ctx,next,t.actions).win)continue;
     if(!Array.from({length:t.certificate.lag+1},(_,delay)=>fair.run(ctx,next,t.actions,delay).win).every(Boolean))continue;
     const trace=fair.trace(ctx,next,t.actions);
     if(!trace.win||trace.elevatedTicks<t.trace.elevatedTicks||trace.rampContactTicks<t.trace.rampContactTicks)continue;
     const audit=fair.audit(ctx,next,t.actions,trace,t.audit.probes.filter(p=>p.delta===-2).map(({tick,section,x,mode})=>({tick,section,x,mode})));
     const near=audit.probes.filter(p=>Math.abs(p.delta)===2),prior=t.audit.probes.filter(p=>Math.abs(p.delta)===2);
     if(audit.passed<t.audit.passed||near.filter(p=>p.win).length<prior.filter(p=>p.win).length||near.filter(p=>p.win).length/Math.max(1,near.length)<minTimingPass)continue;
     const after=fair.shortcuts(ctx,next,t.actions,trace);
     if(count(after)>=count(scan)||after.sections.find(s=>s.section===section.section)?.possibleBypasses.includes(policy))continue;
     const previousKeys=new Set(scan.sections.flatMap(s=>s.possibleBypasses.map(p=>s.section+':'+p)));
     if(after.sections.some(s=>s.possibleBypasses.some(p=>!previousKeys.has(s.section+':'+p))))continue;
     changes.push({section:section.section,policy,object:o,before:count(scan),after:count(after)});
     t={...t,trace,audit,certificate:{...t.certificate,objects:next.objects,practiceStarts:trace.practiceStarts,practiceGuide:trace.practiceGuide},report:reportFor(next,t.report,trace)};
     level=next;scan=after;accepted=true;break;
    }
    if(accepted)break;
   }
   if(accepted)break;
  }
  if(!accepted)break;
 }
 return {level,tuned:t,repair:{before,after:count(scan),attempted,accepted:changes.length,changes,remaining:scan.sections.filter(s=>s.possibleBypasses.length).map(s=>({section:s.section,policies:s.possibleBypasses})),exhaustive:false}};
}
module.exports={repair,candidates,reportFor};
