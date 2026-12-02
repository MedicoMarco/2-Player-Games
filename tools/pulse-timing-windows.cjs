/* Per-edge timing windows on the real deterministic runtime.
   Independent shifts only: success does not imply arbitrary combined shifts. */
'use strict';
const fair=require('./pulse-fairness.cjs'),MS=1000/240;
function edgesFor(level,actions,t){
 const edges=[];
 for(let tick=0;tick<t.states.length;tick++){
  const prev=tick?actions[tick-1]:+t.states[0].held,h=actions[tick];
  if(h===prev)continue;
  const p=t.states[tick];
  let section=level.sections.findIndex(s=>p.x>=s.start&&p.x<s.end);
  if(section<0)section=p.x>=level.sections.at(-1).end?level.sections.length-1:0;
  edges.push({tick,x:Math.round(p.x*100)/100,section,mode:level.sections[section].mode,kind:h?'press':'release'});
 }
 return edges;
}
function shifted(actions,tick,delta,initialHeld=0){
 if(!delta)return actions.slice();
 const target=tick+delta,previous=tick?actions[tick-1]:initialHeld,current=actions[tick];
 if(target<0||target>=actions.length||previous===current)return null;
 const lo=Math.min(tick,target),hi=Math.max(tick,target),old=delta<0?previous:current;
 for(let i=lo;i<hi;i++)if(actions[i]!==old)return null;
 // Never erase another transition. Moving the first press to tick zero is valid.
 if(delta<0&&lo>0&&actions[lo-1]!==old)return null;
 if(delta>0&&actions[hi]!==old)return null;
 const copy=actions.slice();copy.fill(delta<0?current:previous,lo,hi);return copy;
}
function ranges(values,radius){
 const out=[];
 for(let d=-radius;d<=radius;d++){
  if(values[d+radius]!=='pass')continue;
  if(out.length&&out.at(-1)[1]===d-1)out.at(-1)[1]=d;else out.push([d,d]);
 }
 return out;
}
function scan(ctx,level,actions,t,{radius=8,budget=2000000}={}){
 if(!t.win)throw Error('Timing windows require a winning reference');
 const records=edgesFor(level,actions,t).map(e=>({...e,values:Array(radius*2+1).fill('unmeasured'),failures:[]}));
 let simulatedTicks=0,replays=0,passed=0,failed=0,neighborLimited=0;
 for(const e of records)e.values[radius]='pass';
 // Measure the nearest offsets for every edge before spending time on wider offsets.
 for(let distance=1;distance<=radius;distance++)for(const e of records)for(const sign of [-1,1]){
  const delta=sign*distance,slot=radius+delta,changed=shifted(actions,e.tick,delta,+t.states[0].held);
  if(!changed){e.values[slot]='neighbor-limit';neighborLimited++;continue}
  const from=Math.min(e.tick,e.tick+delta);
  if(from>=t.states.length){e.values[slot]='reference-end';continue}
  if(simulatedTicks+actions.length-from>budget)continue;
  const result=fair.run(ctx,level,changed,0,t.states[from],from);
  simulatedTicks+=result.tick-from;replays++;
  e.values[slot]=result.win?'pass':'fail';
  if(result.win)passed++;else{failed++;e.failures.push({delta,x:Math.round(result.p.x),reason:result.p.dead?'collision-or-boundary':'no-finish'})}
 }
 const windows=records.map(e=>{
  const intervals=ranges(e.values,radius),central=intervals.find(([a,b])=>a<=0&&b>=0),[lo,hi]=central;
  const left=lo===-radius?'radius-limit':e.values[radius+lo-1],right=hi===radius?'radius-limit':e.values[radius+hi+1];
  return {tick:e.tick,x:e.x,section:e.section,mode:e.mode,kind:e.kind,earlyTicks:-lo,lateTicks:hi,spanTicks:hi-lo,spanMs:Math.round((hi-lo)*MS*100)/100,leftBound:left,rightBound:right,passIntervals:intervals,offsets:e.values,failures:e.failures,complete:!e.values.includes('unmeasured'),collisionLimited:left==='fail'||right==='fail'};
 });
 const stats=items=>{
  const spans=items.map(w=>w.spanTicks).sort((a,b)=>a-b);
  return {edges:items.length,completeEdges:items.filter(w=>w.complete).length,minimumSpanTicks:spans[0]??null,medianSpanTicks:spans.length?spans[Math.floor((spans.length-1)/2)]:null,narrowCollisionLimited:items.filter(w=>w.complete&&w.collisionLimited&&w.spanTicks<=2).length,narrowNeighborLimited:items.filter(w=>w.complete&&!w.collisionLimited&&w.spanTicks<=2).length};
 };
 const sections=level.sections.map((s,i)=>({section:i,mode:s.mode,...stats(windows.filter(w=>w.section===i))}));
 return {radiusTicks:radius,tickMs:MS,budget,simulatedTicks,replays,passed,failed,neighborLimited,unmeasured:windows.reduce((n,w)=>n+w.offsets.filter(v=>v==='unmeasured').length,0),...stats(windows),sections,windows,independentShiftsOnly:true,globalTimingProven:false};
}
module.exports={scan,shifted,edgesFor};
