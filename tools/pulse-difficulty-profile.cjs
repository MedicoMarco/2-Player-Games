/* Measured demand profile; no invented human difficulty or quality grade. */
'use strict';
const HZ=240,MS=1000/HZ,round=n=>Math.round(n*100)/100;
function quantile(values,p){
 if(!values.length)return null;
 const a=values.slice().sort((x,y)=>x-y),i=(a.length-1)*p,lo=Math.floor(i),hi=Math.ceil(i);
 return round(a[lo]+(a[hi]-a[lo])*(i-lo));
}
function peak(ticks,length){
 let left=0,max=0;
 for(let right=0;right<ticks.length;right++){
  while(ticks[right]-ticks[left]>=length)left++;
  max=Math.max(max,right-left+1);
 }
 return max;
}
function timing(items,radius){
 const probes={pass:0,fail:0,unmeasured:0,neighborLimited:0,other:0};
 for(const w of items)for(let d=-Math.min(2,radius);d<=Math.min(2,radius);d++){
  if(!d)continue;
  const state=w.offsets[radius+d];
  if(state==='neighbor-limit')probes.neighborLimited++;
  else if(['pass','fail','unmeasured'].includes(state))probes[state]++;
  else probes.other++;
 }
 const tested=probes.pass+probes.fail,eligible=tested+probes.unmeasured;
 // Bounds are conservative: unmeasured is unknown, not failure.
 const symmetric=items.map(w=>Math.min(w.earlyTicks,w.lateTicks));
 const collisionBounded=items.filter(w=>w.leftBound==='fail'||w.rightBound==='fail');
 return {edges:items.length,fullyMeasured:items.filter(w=>w.complete).length,nearRadiusTicks:Math.min(2,radius),nearProbes:probes,
 nearCoverage:eligible?round(tested/eligible):null,nearFailureRate:tested?round(probes.fail/tested):null,
 minObservedSymmetricMs:symmetric.length?round(Math.min(...symmetric)*MS):null,
 medianObservedSymmetricMs:symmetric.length?round(quantile(symmetric,.5)*MS):null,
 collisionLimitedEdges:collisionBounded.length,
 tightCollisionEdges:collisionBounded.filter(w=>(w.leftBound==='fail'&&w.earlyTicks<=1)||(w.rightBound==='fail'&&w.lateTicks<=1)).length,
 unknownOffsets:items.reduce((n,w)=>n+w.offsets.filter(x=>x==='unmeasured').length,0)};
}
function coverage(intervals,start,end){
 const sorted=intervals.map(([a,b])=>[Math.max(a,start),Math.min(b,end)]).filter(([a,b])=>b>a).sort((a,b)=>a[0]-b[0]);
 let total=0,last=start;for(const [a,b] of sorted){if(b<=last)continue;total+=b-Math.max(a,last);last=b}
 return end>start?round(total/(end-start)):null;
}
function profile(level,trace,windowReport,interactionReport,requestedDifficulty){
 const sections=level.sections.map((s,i)=>{
  const states=trace.states.filter(p=>p.x>=s.start&&p.x<s.end),items=windowReport.windows.filter(w=>w.section===i&&w.x<s.end+.01);
  const presses=items.filter(w=>w.kind==='press').map(w=>w.tick),releases=items.filter(w=>w.kind==='release').map(w=>w.tick);
  const seconds=states.length/HZ,objects=level.objects.filter(o=>o.x<s.end&&o.x+o.w>s.start);
  const hazards=objects.filter(o=>['spike','saw','hazard'].includes(o.type)),solids=objects.filter(o=>['block','ramp'].includes(o.type));
  const ys=states.map(p=>p.y),verticalTravel=ys.slice(1).reduce((n,y,j)=>n+Math.abs(y-ys[j]),0);
  const gaps=level.gaps.filter(g=>g.x<s.end&&g.x+g.w>s.start);
  const inter=interactionReport.items.filter(o=>o.section===i);
  const timingStats=timing(items,windowReport.radiusTicks);
  return {section:i,mode:s.mode,phase:s.kind??null,gravity:s.gravity??1,bodySize:s.size??32,designDifficulty:s.designDifficulty??requestedDifficulty,seconds:round(seconds),startPercent:round(s.start/level.sections.at(-1).end*100),endPercent:round(s.end/level.sections.at(-1).end*100),
   input:{presses:presses.length,releases:releases.length,transitions:items.length,pressesPerSecond:seconds?round(presses.length/seconds):null,transitionsPerSecond:seconds?round(items.length/seconds):null,
    peakPressesInOneSecond:peak(presses,HZ),peakPressesInHalfSecond:peak(presses,HZ/2),medianPressGapMs:quantile(presses.slice(1).map((tick,j)=>(tick-presses[j])*MS),.5)},
   timing:timingStats,
   architecture:{speed:s.speed,solidCount:solids.length,hazardCount:hazards.length,gapCount:gaps.length,hazardsPer100Tiles:round(hazards.length/(s.end-s.start)*3200),hazardHorizontalCoverage:coverage(hazards.map(o=>[o.x,o.x+o.w]),s.start,s.end),gapCoverage:coverage(gaps.map(g=>[g.x,g.x+g.w]),s.start,s.end),verticalRangePx:ys.length?round(Math.max(...ys)-Math.min(...ys)):null,verticalTravelPerSecond:seconds?round(verticalTravel/seconds):null,...(states.some(p=>p.dual)?{secondaryVerticalRangePx:round(Math.max(...states.filter(p=>p.dual).map(p=>p.dual.y))-Math.min(...states.filter(p=>p.dual).map(p=>p.dual.y)))}:{})},
   interactions:{total:inter.length,usedByAllReferences:inter.filter(o=>o.usedDelays.length===interactionReport.referenceCount).length,referenceDependent:inter.filter(o=>o.status==='reference-dependent').length,confirmedOptional:inter.filter(o=>o.status==='bypass-confirmed').length}};
 });
 const jumps=[];
 for(let i=1;i<sections.length;i++){
  const a=sections[i-1],b=sections[i];
  const rateA=a.input.pressesPerSecond,rateB=b.input.pressesPerSecond;
  const comparable=a.mode===b.mode;
  const highCoverage=[a,b].every(s=>s.timing.nearRadiusTicks===2&&s.timing.nearCoverage!==null&&s.timing.nearCoverage>=.95&&s.timing.nearProbes.pass+s.timing.nearProbes.fail>=8);
  jumps.push({from:i-1,to:i,sameMode:comparable,pressRateChange:rateA!==null&&rateB!==null?round(rateB-rateA):null,speedChange:round(b.architecture.speed-a.architecture.speed),timingFailureRateChange:comparable&&highCoverage&&a.timing.nearFailureRate!==null&&b.timing.nearFailureRate!==null?round(b.timing.nearFailureRate-a.timing.nearFailureRate):null,comparableTiming:comparable&&highCoverage});
 }
 const highest=(read)=>{const a=sections.filter(s=>read(s)!==null);return a.length?a.reduce((best,s)=>read(s)>read(best)?s:best).section:null};
 return {version:1,requestedDifficulty,sections,transitions:jumps,peaks:{pressRateSection:highest(s=>s.input.pressesPerSecond),hazardDensitySection:highest(s=>s.architecture.hazardsPer100Tiles),confirmedTightTimingSection:highest(s=>s.timing.tightCollisionEdges)},humanDifficultyCalibrated:false,automaticDifficultyScore:null,notes:['Input counts describe one certified route, not minimum required effort.','Measured timing is independent-shift evidence; unknown offsets are not failures.','Different modes are not directly ranked by raw rates.']};
}
module.exports={profile,timing,peak,coverage,quantile};
