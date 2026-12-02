/* Conservative bounded repair of confirmed alternative route witnesses. */
'use strict';
const fair=require('./pulse-fairness.cjs'),alt=require('./pulse-alternative-search.cjs'),local=require('./pulse-shortcut-repair.cjs');
function routeFor(actions,w){const a=actions.slice();a.splice(w.startTick,w.endTick-w.startTick,...fair.decode(w.route));return a}
function correct(ctx,base,tuned,{maxRepairs=1,minTimingPass=.7,width=24,stride=12}={}){
 const opts={width,stride};
 let level=base,t=tuned,scan=alt.scan(ctx,level,t.actions,t.trace,opts),attempted=0,rescans=0;
 const before=scan.simplifications,changes=[];
 for(let round=0;round<maxRepairs&&scan.simplifications;round++){
  const targets=scan.sections.flatMap(s=>s.witnesses.filter(w=>w.classification==='simplification-candidate').map(w=>({section:s.section,w,route:routeFor(t.actions,w)})));
  let proposed=null;
  const prior=fair.shortcuts(ctx,level,t.actions,t.trace),keys=new Set(prior.sections.flatMap(s=>s.possibleBypasses.map(p=>s.section+':'+p)));
  const selected=t.audit.probes.filter(p=>p.delta===-2).map(({tick,section,x,mode})=>({tick,section,x,mode}));
  const knownPass=t.audit.probes.filter(p=>p.win);
  // Only test a bounded number of geometries; run the expensive new search once per round.
  for(const target of targets.slice(0,3)){
   const wt=fair.trace(ctx,level,target.route),states=wt.states.slice(target.w.startTick+1,target.w.endTick+1);
   const shapes=local.candidates(ctx,level,t,target.section,'',states);
   shapes.sort((a,b)=>(a.type==='saw')-(b.type==='saw'));
   for(const o of shapes.slice(0,8)){
    attempted++;
    const next={...level,objects:[...level.objects,{...o,complexRepair:true}].sort((a,b)=>a.x-b.x)};
    if(fair.run(ctx,next,target.route).win)continue;
    if(!Array.from({length:t.certificate.lag+1},(_,delay)=>fair.run(ctx,next,t.actions,delay).win).every(Boolean))continue;
    const trace=fair.trace(ctx,next,t.actions);
    if(!trace.win||trace.elevatedTicks<t.trace.elevatedTicks||trace.rampContactTicks<t.trace.rampContactTicks)continue;
    const audit=fair.audit(ctx,next,t.actions,trace,selected);
    if(knownPass.some(p=>!audit.probes.some(q=>q.tick===p.tick&&q.delta===p.delta&&q.win)))continue;
    const near=audit.probes.filter(p=>Math.abs(p.delta)===2);
    if(near.filter(p=>p.win).length/Math.max(1,near.length)<minTimingPass)continue;
    const simple=fair.shortcuts(ctx,next,t.actions,trace);
    if(simple.sections.some(s=>s.possibleBypasses.some(p=>!keys.has(s.section+':'+p))))continue;
    const blocked=targets.filter(q=>!fair.run(ctx,next,q.route).win).length;
    if(!proposed||blocked>proposed.blocked)proposed={next,trace,audit,blocked,section:target.section,object:{...o,complexRepair:true}};
    if(blocked===targets.length)break;
   }
   if(proposed)break;
  }
  if(!proposed)break;
  const {next,trace,audit,blocked,section,object}=proposed;
  const after=alt.scan(ctx,next,t.actions,trace,opts);rescans++;
  if(after.simplifications>=scan.simplifications||after.sections.some((s,i)=>s.status==='budget-exhausted'&&scan.sections[i].status!=='budget-exhausted'))break;
  changes.push({section,object,blockedKnownWitnesses:blocked,before:scan.simplifications,after:after.simplifications});
  t={...t,trace,audit,certificate:{...t.certificate,objects:next.objects,practiceStarts:trace.practiceStarts,practiceGuide:trace.practiceGuide},report:local.reportFor(next,t.report,trace)};
  level=next;scan=after;
 }
 return {level,tuned:t,scan,complexRepair:{before,after:scan.simplifications,attempted,rescans,accepted:changes.length,changes,exhaustive:false}};
}
module.exports={correct,routeFor};
