/* Local timing repair. Keep known successful inputs and re-certify every edit. */
'use strict';
const fair=require('./pulse-fairness.cjs'),windows=require('./pulse-timing-windows.cjs'),local=require('./pulse-shortcut-repair.cjs'),interact=require('./pulse-interaction-audit.cjs');
function variants(o){
 if(o.vertices||o.direction||o.required||o.repair||o.complexRepair)return [];
 const out=[];
 if(o.type==='block'||o.type==='spike'){
  for(const n of [4,8]){
   if(o.h-n>= (o.type==='block'?24:20))out.push({...o,y:o.y+n,h:o.h-n});
   if(o.w-n>= (o.type==='block'?24:20))out.push({...o,x:o.x+n,w:o.w-n},{...o,w:o.w-n});
  }
 }else if(o.type==='saw'){
  for(const n of [4,8])if(o.w-n>=20&&o.h-n>=20)out.push({...o,x:o.x+n/2,y:o.y+n/2,w:o.w-n,h:o.h-n});
 }else if(o.type==='hazard'&&['top','bottom'].includes(o.side)){
  for(const n of [4,8])if(o.h-n>=20)out.push({...o,y:o.y+(o.side==='bottom'?n:0),h:o.h-n});
 }
 return out;
}
function replayShift(ctx,level,t,e,delta){
 const a=windows.shifted(t.actions,e.tick,delta,+t.trace.states[0].held);
 return a?fair.run(ctx,level,a).win:false;
}
function sameInteractions(level,next,refs,after){
 return after.every((r,d)=>{
  if(!r.win)return false;
  const a=[...refs[d].used].map(([i,k])=>[level.objects[i],k]),b=[...r.used].map(([i,k])=>[next.objects[i],k]);
  return a.length===b.length&&a.every(([o,k],i)=>o===b[i][0]&&Math.abs(k-b[i][1])<=1);
 });
}
function repair(ctx,base,tuned,{maxRepairs=1,radius=4,budget=900000}={}){
 let level=base,t=tuned,attempted=0,checked=0;const changes=[],rejected=[];
 let scan=windows.scan(ctx,level,t.actions,t.trace,{radius,budget});
 for(let round=0;round<maxRepairs;round++){
  const critical=scan.windows.filter(w=>w.collisionLimited&&w.spanTicks<=6).sort((a,b)=>a.spanTicks-b.spanTicks||a.tick-b.tick);
  if(!critical.length)break;
  let accepted=false;
  const refs=Array.from({length:t.certificate.lag+1},(_,delay)=>interact.activations(ctx,level,t.actions,delay));
  const selected=t.audit.probes.filter(p=>p.delta===-2).map(({tick,section,x,mode})=>({tick,section,x,mode}));
  const keys=new Set(fair.shortcuts(ctx,level,t.actions,t.trace).sections.flatMap(s=>s.possibleBypasses.map(p=>s.section+':'+p)));
  // A bounded edit search, ranked by actual collision position.
  for(const e of critical.slice(0,3)){
   const fail=e.failures.filter(f=>f.delta===-e.earlyTicks-1||f.delta===e.lateTicks+1);
   const shapes=[];
   for(const f of fail){
    const changed=windows.shifted(t.actions,e.tick,f.delta,+t.trace.states[0].held);
    if(!changed)continue;
    const p=fair.run(ctx,level,changed).p;
    const s=level.sections[e.section];
    for(const o of level.objects){
     if(o.x<s.start+64||o.x+o.w>s.end-64||o.x>p.x+38||o.x+o.w<p.x-8||o.y>p.y+36||o.y+o.h<p.y-6)continue;
     for(const v of variants(o))if(!shapes.some(q=>q.o===o&&q.v.x===v.x&&q.v.y===v.y&&q.v.w===v.w&&q.v.h===v.h))shapes.push({o,v,delta:f.delta});
    }
   }
   for(const {o,v,delta} of shapes.slice(0,12)){
    attempted++;
    const next={...level,objects:level.objects.map(q=>q===o?v:q).sort((a,b)=>a.x-b.x)};
    if(!replayShift(ctx,next,t,e,delta))continue;
    const after=refs.map((_,d)=>interact.activations(ctx,next,t.actions,d));
    if(!sameInteractions(level,next,refs,after))continue;
    const trace=fair.trace(ctx,next,t.actions);
    if(!trace.win||trace.elevatedTicks<Math.floor(t.trace.elevatedTicks*.95)||trace.rampContactTicks<t.trace.rampContactTicks)continue;
    const audit=fair.audit(ctx,next,t.actions,trace,selected);
    if(t.audit.probes.some(p=>p.win&&!audit.probes.some(q=>q.tick===p.tick&&q.delta===p.delta&&q.win)))continue;
    if(fair.shortcuts(ctx,next,t.actions,trace).sections.some(s=>s.possibleBypasses.some(p=>!keys.has(s.section+':'+p))))continue;
    if([0,1].some(h=>fair.run(ctx,next,Array(t.actions.length).fill(h)).win))continue;
    // Confirm all measured passing offsets, including noncontiguous intervals.
    const recheck=windows.scan(ctx,next,t.actions,trace,{radius,budget});checked++;
    const map=new Map(recheck.windows.map(w=>[w.tick,w]));
    if(scan.windows.some(w=>w.offsets.some((status,i)=>status==='pass'&&map.get(w.tick)?.offsets[i]!=='pass')))continue;
    const improved=map.get(e.tick);
    if(!improved||improved.spanTicks<=e.spanTicks)continue;
    changes.push({tick:e.tick,type:o.type,from:{x:o.x,y:o.y,w:o.w,h:o.h},to:{x:v.x,y:v.y,w:v.w,h:v.h},beforeTicks:e.spanTicks,afterTicks:improved.spanTicks});
    level=next;t={...t,trace,audit,certificate:{...t.certificate,objects:next.objects,practiceStarts:trace.practiceStarts,practiceGuide:trace.practiceGuide},report:local.reportFor(next,t.report,trace)};
    scan=recheck;accepted=true;break;
   }
   if(accepted)break;
  }
  if(!accepted)break;
 }
 return {level,tuned:t,repair:{attempted,checked,accepted:changes.length,changes,remainingCritical:scan.windows.filter(w=>w.collisionLimited&&w.spanTicks<=6).length,radius,budget,unmeasured:scan.unmeasured}};
}
module.exports={repair,variants};
