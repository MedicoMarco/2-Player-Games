/* Mode-specific challenge targets. Provisional design heuristics, not player ratings. */
'use strict';
const base=require('./pulse-progression-policy.cjs');
const round=n=>Math.round(n*10000)/10000;
// Rates refer only to the certified path. Multiple indicators are required.
const modes={dualWave:{rate:[.85,1.2,1.6],vertical:[45,65,85],coverage:[.35,.5,.65]},dual:{rate:[.85,1.2,1.6],vertical:[45,65,85],coverage:[.35,.5,.65]},swing:{rate:[1,1.4,1.8],vertical:[100,140,175],coverage:[.30,.45,.60]},spider:{rate:[.7,1,1.3],vertical:[180,220,260],coverage:[.10,.15,.20]},ball:{rate:[.6,.8,1],vertical:[180,220,260],coverage:[.10,.15,.20]},cube:{rate:[.65,1,1.35],vertical:[64,96,128],coverage:[.06,.10,.14]},robot:{rate:[.55,.9,1.2],vertical:[64,96,128],coverage:[.06,.10,.14]},ship:{rate:[.85,1.2,1.6],vertical:[100,140,175],coverage:[.35,.5,.65]},wave:{rate:[2,3,4],vertical:[100,140,175],coverage:[.35,.5,.65]},ufo:{rate:[1,1.4,1.8],vertical:[100,140,175],coverage:[.35,.5,.65]}};
function target(mode,difficulty){
 const m=modes[mode],band=Math.min(2,Math.floor(difficulty/4));
 if(!m)throw Error('Unsupported challenge mode '+mode);
 return {pressRate:m.rate[band],verticalRange:m.vertical[band],hazardCoverage:m.coverage[band]};
}
function assess(profile,targets){
 const safety=base.assess(profile,targets);
 const sections=profile.sections.map((s,i)=>{
  const t=target(s.mode,targets[i]),v={pressRate:s.input.pressesPerSecond,verticalRange:s.architecture.verticalRangePx,hazardCoverage:s.architecture.hazardHorizontalCoverage};
  const known=Object.keys(t).every(k=>Number.isFinite(v[k]));
  const deficits=known?Object.keys(t).filter(k=>v[k]<t[k]).map(k=>({metric:k,actual:v[k],target:t[k],shortfall:round((t[k]-v[k])/t[k])})):[];
  // Two independent indicators, minimum duration, and reliable near-timing evidence.
  const eligible=known&&s.seconds>=3&&safety.sections[i].sufficientTimingEvidence&&!safety.sections[i].issues.length;
  const underloaded=eligible&&deficits.length>=2;
  return {section:i,mode:s.mode,designDifficulty:s.designDifficulty,targets:t,measured:v,eligible,deficits,underloaded,shortfall:underloaded?round(deficits.reduce((n,d)=>n+d.shortfall,0)):0};
 });
 return {sections,count:sections.filter(s=>s.underloaded).length,shortfall:round(sections.reduce((n,s)=>n+s.shortfall,0)),safety,calibrated:false};
}
function propose(level,report,maxDifficulty,specs=[]){
 if(report.safety.issueCount)return null;
 for(const c of report.sections.filter(s=>s.underloaded).sort((a,b)=>b.shortfall-a.shortfall||a.section-b.section)){
  const s=level.sections[c.section];
  if(specs[c.section]?.difficulty!==undefined||s.flightPhrase)continue;
  // Stay within the overall requested difficulty and preserve speed/section length.
  const boundaries=['cube','robot'].includes(s.mode)?[1,2,5]:[1,2,3,6,9];
  const next=boundaries.find(d=>d>s.designDifficulty&&d<=maxDifficulty);
  if(next!==undefined)return {section:c.section,from:s.designDifficulty,to:next,reason:['low-measured-challenge'],direction:'up',speedUnchanged:true};
 }
 return null;
}
function better(before,after,section){
 if(after.safety.issueCount>before.safety.issueCount||after.safety.excess>before.safety.excess)return false;
 if(before.safety.sections.some((s,i)=>s.sufficientTimingEvidence&&!after.safety.sections[i].sufficientTimingEvidence))return false;
 if(after.safety.sections.some((s,i)=>s.issues.some(q=>!before.safety.sections[i].issues.some(p=>p.kind===q.kind))))return false;
 if(before.sections.some((s,i)=>s.eligible&&!after.sections[i].eligible))return false;
 if(after.sections.some((s,i)=>i!==section&&s.underloaded&&!before.sections[i].underloaded))return false;
 const a=before.sections[section],b=after.sections[section];
 return !!a?.underloaded&&!!b?.eligible&&b.shortfall<a.shortfall-1e-6&&after.shortfall<before.shortfall-1e-6;
}
module.exports={target,assess,propose,better};
