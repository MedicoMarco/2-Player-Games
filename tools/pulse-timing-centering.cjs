/* Center a certified input in its measured window without changing geometry. */
'use strict';
const fair=require('./pulse-fairness.cjs'),windows=require('./pulse-timing-windows.cjs'),interaction=require('./pulse-interaction-audit.cjs'),local=require('./pulse-shortcut-repair.cjs');
const margin=w=>Math.min(w.earlyTicks,w.lateTicks);
function optimize(ctx,level,tuned,{maxMoves=1,radius=4,budget=900000}={}){
 let t=tuned,scan=windows.scan(ctx,level,t.actions,t.trace,{radius,budget}),attempted=0,rescans=0,quickPassed=0;
 const changes=[];
 for(let round=0;round<maxMoves;round++){
  const candidates=scan.windows.filter(w=>w.collisionLimited&&Math.abs(w.earlyTicks-w.lateTicks)>=2).sort((a,b)=>margin(a)-margin(b)||Math.abs(b.earlyTicks-b.lateTicks)-Math.abs(a.earlyTicks-a.lateTicks)||a.tick-b.tick);
  if(!candidates.length)break;
  const refs=Array.from({length:t.certificate.lag+1},(_,delay)=>interaction.activations(ctx,level,t.actions,delay));
  const keys=new Set(fair.shortcuts(ctx,level,t.actions,t.trace).sections.flatMap(s=>s.possibleBypasses.map(p=>s.section+':'+p)));
  const selected=t.audit.probes.filter(p=>p.delta===-2).map(({tick,section,x,mode})=>({tick,section,x,mode}));
  let accepted=false,roundRescans=0;
  outer:for(const w of candidates.slice(0,8)){
   const mid=Math.trunc((w.lateTicks-w.earlyTicks)/2),deltas=[...new Set([mid,Math.sign(mid)])].filter(Boolean);
   for(const delta of deltas){
    if(roundRescans>=3)break outer;
    const actions=windows.shifted(t.actions,w.tick,delta,+t.trace.states[0].held);
    if(!actions)continue;attempted++;
    const tick=w.tick+delta;
    const trace=fair.trace(ctx,level,actions);
    if(!trace.win||trace.elevatedTicks<Math.floor(t.trace.elevatedTicks*.95)||trace.rampContactTicks<t.trace.rampContactTicks)continue;
    const after=refs.map((_,delay)=>interaction.activations(ctx,level,actions,delay));
    // Keep every reference activation and order, including optional interactions.
    if(after.some((r,d)=>{const a=[...refs[d].used],b=[...r.used];return !r.win||a.length!==b.length||a.some(([i,k],j)=>i!==b[j][0]||Math.abs(k-b[j][1])>Math.abs(delta)+1)}))continue;
    const newSelected=selected.map(e=>e.tick===w.tick?{...e,tick,x:trace.states[tick].x}:e),audit=fair.audit(ctx,level,actions,trace,newSelected);
    if(t.audit.probes.some(p=>p.win&&!audit.probes.some(q=>q.tick===(p.tick===w.tick?tick:p.tick)&&q.delta===p.delta&&q.win)))continue;
    if(fair.shortcuts(ctx,level,actions,trace).sections.some(s=>s.possibleBypasses.some(p=>!keys.has(s.section+':'+p))))continue;
    quickPassed++;
    const recheck=windows.scan(ctx,level,actions,trace,{radius,budget});rescans++;roundRescans++;
    const byTick=new Map(recheck.windows.map(e=>[e.tick,e])),now=byTick.get(tick);
    if(!now||margin(now)<=margin(w))continue;
    // Keep every measured successful offset at all unchanged input edges.
    // The target edge is deliberately re-centered, so compare symmetric margin there.
    if(scan.windows.some(e=>e.tick!==w.tick&&e.offsets.some((status,i)=>status==='pass'&&byTick.get(e.tick)?.offsets[i]!=='pass')))continue;
    if(scan.windows.length!==recheck.windows.length)continue;
    changes.push({oldTick:w.tick,newTick:tick,delta,section:w.section,kind:w.kind,before:{early:w.earlyTicks,late:w.lateTicks,symmetric:margin(w)},after:{early:now.earlyTicks,late:now.lateTicks,symmetric:margin(now)}});
    t={...t,actions,trace,audit,certificate:{...t.certificate,route:fair.encode(actions),practiceStarts:trace.practiceStarts,practiceGuide:trace.practiceGuide},report:local.reportFor(level,t.report,trace)};
    scan=recheck;accepted=true;break outer;
   }
  }
  if(!accepted)break;
 }
 return {level,tuned:t,centering:{attempted,quickPassed,rescans,accepted:changes.length,changes,radius,budget,unmeasured:scan.unmeasured,geometryChanged:false}};
}
module.exports={optimize,margin};
