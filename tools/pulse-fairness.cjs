/* Bounded deterministic timing optimization and shortcut diagnostics. */
'use strict';
const STEP=1/240;
const decode=route=>route.flatMap(([h,n])=>Array(n).fill(h));
function encode(actions){const out=[];for(const h of actions){if(out.at(-1)?.[0]===h)out.at(-1)[1]++;else out.push([h,1])}return out}
function tick(ctx,p,h){if(h&&!p.held)p.buffer=Math.max(p.buffer||0,STEP*5);ctx.PulseCampaign.step(p,!!h,STEP)}
function run(ctx,level,actions,delay=0,start=null,from=0,until=Infinity){
 const p=start?{...start,level}:ctx.PulseCampaign.fresh(level);let i=from;
 for(;i<actions.length&&!p.dead&&!p.win&&p.x<until;i++)tick(ctx,p,i>=delay?actions[i-delay]:0);
 return {p,tick:i,win:!!p.win,reached:!p.dead&&(p.win||p.x>=until)};
}
function trace(ctx,level,actions){
 const p=ctx.PulseCampaign.fresh(level),states=[],edges=[],practiceStarts={},practiceGuide=[];
 let elevatedTicks=0,rampContactTicks=0,flightMin=Infinity,flightMax=-Infinity,ci=1,last=0;
 for(let i=0;i<actions.length&&!p.dead&&!p.win;i++){
  states.push({...p});
  const h=actions[i];if(i>0&&h!==last)edges.push({tick:i,section:Math.max(0,level.sections.findIndex(s=>p.x>=s.start&&p.x<s.end)),x:p.x,mode:p.mode});
  tick(ctx,p,h);
  while(ci<level.checkpoints.length&&p.x>=level.checkpoints[ci]){const {level:ignored,...state}=p;practiceStarts[level.checkpoints[ci++]]={tick:i+1,state}}
  if(['ship','wave','ufo','swing','dual','dualWave'].includes(p.mode)){flightMin=Math.min(flightMin,p.y);flightMax=Math.max(flightMax,p.y);if(i%24===0)practiceGuide.push({x:Math.round(p.x+(p.size??32)/2),y:Math.round(p.y+(p.size??32)/2),kind:'flight'})}
  else {if(!['ball','spider'].includes(p.mode)&&p.on&&(p.gravity===-1?p.support>54:p.support<372))elevatedTicks++;if(p.on&&p.rampSupport)rampContactTicks++;if(h&&!last)practiceGuide.push({x:Math.round(p.x+(p.size??32)/2),y:Math.round(p.y+(p.size??32)/2),kind:'press'})}last=h;
 }
 return {states,edges,practiceStarts,practiceGuide,elevatedTicks,rampContactTicks,flightRange:Number.isFinite(flightMin)?Math.round(flightMax-flightMin):0,win:p.win};
}
function sampleEdges(t,max=24){
 const buckets=new Map();for(const e of t.edges){if(!buckets.has(e.section))buckets.set(e.section,[]);buckets.get(e.section).push(e)}
 const selected=[];const per=Math.max(2,Math.floor(max/Math.max(1,buckets.size)));
 for(const b of buckets.values())for(let j=0;j<Math.min(per,b.length);j++)selected.push(b[Math.floor((j+.5)*b.length/Math.min(per,b.length))]);
 return selected.sort((a,b)=>a.tick-b.tick);
}
function shifted(actions,t,delta){
 const lo=Math.min(t,t+delta),hi=Math.max(t,t+delta);
 if(lo<1||hi>=actions.length||actions[t]===actions[t-1])return null;
 const old=delta<0?actions[t-1]:actions[t];
 for(let i=lo;i<hi;i++)if(actions[i]!==old)return null;
 // Preserve the neighboring edge and ensure no input run is removed.
 if(delta<0&&actions[lo-1]!==old||delta>0&&actions[hi]!==old)return null;
 const next=actions.slice();next.fill(delta<0?actions[t]:actions[t-1],lo,hi);return next;
}
function audit(ctx,level,actions,t,selected=sampleEdges(t),radii=[2,4]){
 const probes=[];for(const e of selected)for(const radius of radii)for(const sign of [-1,1]){
  const delta=sign*radius,next=shifted(actions,e.tick,delta);
  if(!next){probes.push({...e,delta,win:false,reason:'adjacent-input'});continue}
  const from=Math.min(e.tick,e.tick+delta),r=run(ctx,level,next,0,t.states[from],from);
  probes.push({...e,delta,win:r.win,reason:r.win?null:'collision',failureX:r.win?null:Math.round(r.p.x)});
 }
 return {probes,passed:probes.filter(p=>p.win).length,tests:probes.length};
}
function optimize(ctx,level,certificate,report){
 let actions=decode(certificate.route),t=trace(ctx,level,actions),selected=sampleEdges(t),initial=audit(ctx,level,actions,t,selected),current=initial,accepted=0,attempted=0;
 if(!t.win)throw Error('Reference route failed before timing optimization');
 const baseline={elevated:t.elevatedTicks,ramp:t.rampContactTicks};
 // Choose failed 2-tick edges first; bounded coordinate descent on the same sampled edges.
 for(let round=0;round<3;round++){
  const critical=[...new Set(current.probes.filter(p=>!p.win&&Math.abs(p.delta)===2).map(p=>p.tick))];
  if(!critical.length)break;
  let improved=false;
  for(const at of critical.slice(0,3)){
   for(const delta of [-2,2,-4,4]){
    const next=shifted(actions,at,delta);if(!next)continue;attempted++;
    const from=Math.min(at,at+delta);if(!run(ctx,level,next,0,t.states[from],from).win)continue;
    const nt=trace(ctx,level,next);
    if((baseline.elevated&&!nt.elevatedTicks)||(baseline.ramp&&!nt.rampContactTicks))continue;
    const ns=selected.map(e=>e.tick===at?{...e,tick:at+delta,x:nt.states[at+delta].x}:e),na=audit(ctx,level,next,nt,ns);
    const small=q=>q.probes.filter(p=>Math.abs(p.delta)===2&&p.win).length;
    if(small(na)<small(current)||na.passed<=current.passed)continue;
    if(!Array.from({length:certificate.lag+1},(_,delay)=>run(ctx,level,next,delay).win).every(Boolean))continue;
    actions=next;t=nt;selected=ns;current=na;accepted++;improved=true;break;
   }
   if(improved)break;
  }
  if(!improved)break;
 }
 // Freshly rebuild all practice metadata if the input sequence changed.
 const cert={...certificate,route:encode(actions),practiceStarts:t.practiceStarts,practiceGuide:t.practiceGuide};
 const nextReport={...report,elevatedTicks:t.elevatedTicks,rampContactTicks:t.rampContactTicks,flightRange:t.flightRange,checkpoints:Object.keys(t.practiceStarts).length};
 // Ground phrase activation flags depend on the exact reference route.
 nextReport.groundPhrases=report.groundPhrases.map(p=>{
  const states=t.states.filter(s=>s.x>=p.start&&s.x<=p.end),inside=i=>i>=0&&level.objects[i]?.x>=p.start&&level.objects[i]?.x<p.end;
  return {...p,referenceOrbUsed:states.some(s=>inside(s.orb)),referencePadUsed:states.some(s=>inside(s.pad))};
 });
 return {certificate:cert,report:nextReport,actions,trace:t,audit:current,optimization:{attempted,accepted,beforePassed:initial.passed,afterPassed:current.passed,tests:current.tests}};
}
function shortcuts(ctx,level,actions,t){
 const sections=[];
 for(const [index,s] of level.sections.entries()){
  const start=t.states.findIndex(p=>p.x>=s.start),end=t.states.findIndex(p=>p.x>=s.end);
  if(start<0)continue;const stop=end<0?actions.length:end+1;
  const trials=[];
  for(const [name,policy] of [['release',()=>0],['hold',()=>1],...([8,16,24,40,64].map(period=>['periodic-'+period,i=>i%period<Math.ceil(period/2)?1:0]))]){
   const next=actions.slice();for(let i=start;i<stop;i++)next[i]=policy(i-start);
   const r=run(ctx,level,next,0,t.states[start],start,s.end);
   trials.push({policy:name,reached:r.reached,fullWin:r.reached&&run(ctx,level,next,0,t.states[start],start).win});
  }
  sections.push({section:index,mode:s.mode,trials,possibleBypasses:trials.filter(q=>q.reached).map(q=>q.policy)});
 }
 return {sections,tests:sections.reduce((n,s)=>n+s.trials.length,0),sectionBypasses:sections.filter(s=>s.possibleBypasses.length>0).length,fullWinVariants:sections.flatMap(s=>s.trials.filter(q=>q.fullWin).map(q=>({section:s.section,policy:q.policy}))),exhaustive:false};
}
function summarize(level,audit,t){
 const sections=level.sections.map((s,i)=>{
  const probes=audit.probes.filter(p=>p.section===i),small=probes.filter(p=>Math.abs(p.delta)===2),large=probes.filter(p=>Math.abs(p.delta)===4),edges=t.edges.filter(e=>e.section===i).length;
  return {section:i,mode:s.mode,inputTransitions:edges,transitionsPerSecond:Math.round(edges/((s.end-s.start)/s.speed)*100)/100,sampledEdges:new Set(probes.map(p=>p.tick)).size,nearPass:small.filter(p=>p.win).length,nearTests:small.length,widePass:large.filter(p=>p.win).length,wideTests:large.length,criticalEdges:[...new Set(small.filter(p=>!p.win).map(p=>p.tick))]};
 });
 return {sections,stepMs:1000/240,measuredDifficultyOnly:true,sampledEdges:new Set(audit.probes.map(p=>p.tick)).size,totalEdges:t.edges.length};
}
module.exports={decode,encode,run,trace,shifted,audit,optimize,shortcuts,summarize,sampleEdges};
