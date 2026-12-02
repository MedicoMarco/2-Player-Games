/* Evidence-based progression guardrails; provisional design thresholds, not human ratings. */
'use strict';
const round=n=>Math.round(n*10000)/10000;
function limits(difficulty){
 return difficulty<4?{nearFailure:.12,tightShare:.10}:difficulty<8?{nearFailure:.20,tightShare:.18}:{nearFailure:.30,tightShare:.25};
}
function assess(profile,targets){
 const sections=profile.sections.map((s,i)=>{
  const t=s.timing,l=limits(targets[i]),tested=t.nearProbes.pass+t.nearProbes.fail,eligible=tested+t.nearProbes.unmeasured;
  const sufficient=t.nearRadiusTicks===2&&tested>=12&&eligible>0&&tested/eligible>=.95;
  const rate=sufficient?t.nearProbes.fail/tested:null,share=t.edges?t.tightCollisionEdges/t.edges:0,issues=[];
  if(rate!==null&&rate>l.nearFailure)issues.push({kind:'near-timing-failure',measured:round(rate),limit:l.nearFailure,excess:round(rate-l.nearFailure)});
  if(t.tightCollisionEdges>=2&&share>l.tightShare)issues.push({kind:'confirmed-tight-edges',measured:round(share),limit:l.tightShare,excess:round(share-l.tightShare)});
  return {section:i,mode:s.mode,targetDifficulty:targets[i],effectiveDifficulty:s.designDifficulty,limits:l,sufficientTimingEvidence:sufficient,tested,eligible,issues};
 });
 const jumps=profile.transitions.filter(t=>t.comparableTiming&&t.timingFailureRateChange!==null&&t.timingFailureRateChange>.15).map(t=>({from:t.from,to:t.to,change:t.timingFailureRateChange,kind:'same-mode-timing-spike'}));
 return {sections,jumps,issueCount:sections.reduce((n,s)=>n+s.issues.length,0),excess:round(sections.reduce((n,s)=>n+s.issues.reduce((m,i)=>m+i.excess,0),0)),unknownSections:sections.filter(s=>!s.sufficientTimingEvidence).map(s=>s.section),calibrated:false};
}
function propose(level,assessment,specs=[]){
 const candidates=assessment.sections.filter(s=>s.issues.length).sort((a,b)=>b.issues.reduce((n,i)=>n+i.excess,0)-a.issues.reduce((n,i)=>n+i.excess,0)||a.section-b.section);
 for(const c of candidates){
  const s=level.sections[c.section],spec=specs[c.section];
  if(spec?.difficulty!==undefined||s.flightPhrase||s.designDifficulty===0)continue;
  const ground=['cube','robot'].includes(s.mode);
  const boundaries=ground?[4,1,0]:[8,5,2,1,0];
  const next=boundaries.find(d=>d<s.designDifficulty);
  if(next===undefined)continue;
  return {section:c.section,from:s.designDifficulty,to:next,reason:c.issues.map(i=>i.kind),speedUnchanged:true};
 }
 return null;
}
function better(before,after){
 if(before.sections.some((s,i)=>s.sufficientTimingEvidence&&!after.sections[i].sufficientTimingEvidence))return false;
 if(after.sections.some((s,i)=>s.issues.some(q=>!before.sections[i].issues.some(p=>p.kind===q.kind))))return false;
 return after.issueCount<before.issueCount||after.issueCount===before.issueCount&&after.excess+1e-6<before.excess;
}
module.exports={limits,assess,propose,better};
