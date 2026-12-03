'use strict';
/* Bounded beat alignment of certified press edges; never modifies geometry. */
function distance(time,bpm){const grid=30/bpm;return Math.abs(time-Math.round(time/grid)*grid)}
function proposals(level,trace,scan){
 const candidates=[];
 for(const w of scan.windows){
  if(w.kind!=='press'||!trace.states[w.tick])continue;
  const before=distance(trace.states[w.tick].musicTime,level.bpm);
  for(let delta=-Math.min(4,scan.radiusTicks);delta<=Math.min(4,scan.radiusTicks);delta++){
   if(!delta||w.offsets[scan.radiusTicks+delta]!=='pass')continue;
   const state=trace.states[w.tick+delta];
   const s=level.sections[w.section];
   if(!state||!s||state.x<s.start||state.x>=s.end)continue;
   const gain=before-distance(state.musicTime,level.bpm);
   if(gain>1e-6)candidates.push({tick:w.tick,delta,section:w.section,gain});
  }
 }
 return candidates.sort((a,b)=>b.gain-a.gain||Math.abs(a.delta)-Math.abs(b.delta)||a.tick-b.tick||a.delta-b.delta);
}
function preservesWindows(before,after,oldTick,newTick){
 if(before.radiusTicks!==after.radiusTicks||before.windows.length!==after.windows.length||after.unmeasured>before.unmeasured)return false;
 const map=new Map(after.windows.map(w=>[w.tick,w]));
 return before.windows.every(w=>{
  const q=map.get(w.tick===oldTick?newTick:w.tick);
  return !!q&&q.section===w.section&&q.kind===w.kind&&q.earlyTicks>=w.earlyTicks&&q.lateTicks>=w.lateTicks&&w.offsets.every((v,i)=>v!=='pass'||q.offsets[i]==='pass');
 });
}
function replaySignature(ctx,level,actions,delay){
 const p=ctx.PulseCampaign.fresh(level),used=[];
 for(let i=0;i<actions.length&&!p.dead&&!p.win;i++){
  const before=[p.orb,p.pad,p.dual?.orb,p.dual?.pad],h=i>=delay&&!!actions[i-delay];
  if(h&&!p.held)p.buffer=Math.max(p.buffer||0,5/240);
  ctx.PulseCampaign.step(p,h,1/240);
  const after=[p.orb,p.pad,p.dual?.orb,p.dual?.pad];
  for(let j=0;j<4;j++)if(after[j]>=0&&after[j]!==before[j]&&level.objects[after[j]]?.type===(j%2?'pad':'orb'))used.push([j,after[j],i]);
 }
 return {win:!!p.win&&p.portalIndex===level.portals.length,used};
}
function sameSignature(a,b,delta){
 return a.win&&b.win&&a.used.length===b.used.length&&a.used.every(([body,index,tick],i)=>body===b.used[i][0]&&index===b.used[i][1]&&Math.abs(tick-b.used[i][2])<=Math.abs(delta)+1);
}
function pressError(level,trace,actions){
 let error=0;
 for(let i=0;i<trace.states.length;i++)if(actions[i]&&!(i?actions[i-1]:trace.states[0].held))error+=distance(trace.states[i].musicTime,level.bpm);
 return error;
}
function optimizeWith(ctx,level,tuned,options,deps){
 const {maxMoves=1,radius=4,budget=900000,maxTrials=8}=options;
 const {fair,windows,local,signature=replaySignature}=deps;
 let t=tuned,scan=null,attempted=0,rescans=0,changes=[];
 const before=pressError(level,t.trace,t.actions);
 for(let round=0;round<maxMoves;round++){
  scan??=windows.scan(ctx,level,t.actions,t.trace,{radius,budget});
  const candidates=proposals(level,t.trace,scan).slice(0,maxTrials);
  if(!candidates.length)break;
  const refs=Array.from({length:t.certificate.lag+1},(_,delay)=>signature(ctx,level,t.actions,delay));
  const keys=new Set(fair.shortcuts(ctx,level,t.actions,t.trace).sections.flatMap(s=>s.possibleBypasses.map(p=>s.section+':'+p)));
  const selected=t.audit.probes.filter(p=>p.delta===-2).map(({tick,section,x,mode})=>({tick,section,x,mode}));
  const oldError=pressError(level,t.trace,t.actions);
  let accepted=false,roundRescans=0;
  for(const c of candidates){
   if(roundRescans>=2)break;
   const actions=windows.shifted(t.actions,c.tick,c.delta,+t.trace.states[0].held);
   if(!actions)continue;
   attempted++;
   const tick=c.tick+c.delta,trace=fair.trace(ctx,level,actions);
   if(!trace.win||trace.elevatedTicks<t.trace.elevatedTicks||trace.rampContactTicks<t.trace.rampContactTicks||trace.flightRange<t.trace.flightRange)continue;
   const nextError=pressError(level,trace,actions);
   if(!(nextError<oldError-1e-6))continue;
   if(refs.some((r,d)=>!sameSignature(r,signature(ctx,level,actions,d),c.delta)))continue;
   const updated=selected.map(e=>e.tick===c.tick?{...e,tick,x:trace.states[tick].x}:e);
   const audit=fair.audit(ctx,level,actions,trace,updated);
   if(t.audit.probes.some(p=>p.win&&!audit.probes.some(q=>q.tick===(p.tick===c.tick?tick:p.tick)&&q.delta===p.delta&&q.win)))continue;
   if(fair.shortcuts(ctx,level,actions,trace).sections.some(s=>s.possibleBypasses.some(p=>!keys.has(s.section+':'+p))))continue;
   const next=windows.scan(ctx,level,actions,trace,{radius,budget});rescans++;roundRescans++;
   if(!preservesWindows(scan,next,c.tick,tick))continue;
   changes.push({section:c.section,oldTick:c.tick,newTick:tick,delta:c.delta,improvementMs:Math.round((oldError-nextError)*1e6)/1000});
   t={...t,actions,trace,audit,certificate:{...t.certificate,route:fair.encode(actions),practiceStarts:trace.practiceStarts,practiceGuide:trace.practiceGuide},report:local.reportFor(level,t.report,trace)};
   scan=next;accepted=true;break;
  }
  if(!accepted)break;
 }
 return {level,tuned:t,optimization:{attempted,rescans,accepted:changes.length,changes,beforeTotalPressErrorMs:Math.round(before*1e6)/1000,afterTotalPressErrorMs:Math.round(pressError(level,t.trace,t.actions)*1e6)/1000,geometryChanged:false,independentTimingOnly:true,disabled:!maxMoves}};
}
function optimize(ctx,level,tuned,options={}){return optimizeWith(ctx,level,tuned,options,{fair:require('./pulse-fairness.cjs'),windows:require('./pulse-timing-windows.cjs'),local:require('./pulse-shortcut-repair.cjs')});}
module.exports={optimize,optimizeWith,proposals,preservesWindows,replaySignature,sameSignature,pressError};
