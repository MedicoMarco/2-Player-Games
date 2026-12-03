/* Advanced, bounded shortcut diagnostics for individually authored levels.
   Reports local bypasses separately from full wins and material route changes. */
'use strict';
const fair=require('./pulse-fairness.cjs'),alt=require('./pulse-alternative-search.cjs');
function integer(n,min,max){if(!Number.isInteger(n)||n<min||n>max)throw Error('Deep shortcuts: invalid search limit');return n}
function options(raw={}){
 if(!raw||typeof raw!=='object'||Array.isArray(raw))throw Error('Deep shortcuts: invalid options');
 if(raw.strict!==undefined&&typeof raw.strict!=='boolean')throw Error('Deep shortcuts: invalid strict flag');
 return {strict:raw.strict===true,width:integer(raw.width??24,8,64),stride:integer(raw.stride??12,4,24),budget:integer(raw.budget??180000,1000,500000)};
}
function scan(ctx,level,actions,trace,raw={}){
 const opt=options(raw),finish=fair.run(ctx,level,actions);
 if(!trace.win||!finish.win)throw Error('Deep shortcuts: reference must win');
 // The regular trace stores pre-step states; append the terminal state so
 // the last section is searchable even without a run-out tail.
 const t={...trace,states:[...trace.states,finish.p]};
 const beam=alt.scan(ctx,level,actions,t,opt),sections=[];
 const policies=[];
 for(const period of [8,12,16,24,32,40,48,64,80,96])
  for(const duty of [.25,.5,.75])for(const phase of [0,.25,.5,.75])
   policies.push({name:'period-'+period+'-duty-'+duty+'-phase-'+phase,fn:i=>((i+Math.floor(period*phase))%period)<Math.max(1,Math.floor(period*duty))?1:0});
 for(const [index,s] of level.sections.entries()){
  const start=t.states.findIndex(p=>p.x>=s.start),end=t.states.findIndex(p=>p.x>=s.end);
  if(start<0||end<=start){sections.push({section:index,status:'missing-reference',tests:0,localBypasses:[],fullWins:[],witnesses:[]});continue}
  const ref=actions.slice(start,end),transitions=alt.transitions(ref,+t.states[start].held),localBypasses=[],fullWins=[],seen=new Set();
  for(const policy of policies){
   const segment=ref.map((_,i)=>policy.fn(i)),sig=segment.join('');
   if(seen.has(sig)||segment.every((h,i)=>h===ref[i]))continue;seen.add(sig);
   const whole=actions.slice();for(let i=0;i<segment.length;i++)whole[start+i]=segment[i];
   const r=fair.run(ctx,level,whole,0,t.states[start],start,s.end);
   if(!r.reached)continue;
   localBypasses.push(policy.name);
   if(!fair.run(ctx,level,whole).win)continue;
   const changes=alt.transitions(segment,+t.states[start].held);
   fullWins.push({policy:policy.name,route:fair.encode(segment),startTick:start,endTick:end,inputTransitions:changes,referenceTransitions:transitions});
  }
  const b=beam.sections[index];
  sections.push({section:index,status:b.status,tests:seen.size,localBypasses,fullWins,witnesses:b.witnesses});
 }
 const incomplete=sections.some(s=>['missing-reference','budget-exhausted'].includes(s.status));
 return {sections,tests:sections.reduce((n,s)=>n+s.tests,0),localBypasses:sections.reduce((n,s)=>n+s.localBypasses.length,0),periodicFullWins:sections.reduce((n,s)=>n+s.fullWins.length,0),distinctRoutes:beam.distinctRoutes,simplifications:beam.simplifications,simulatedBeamTicks:beam.simulatedTicks,incomplete,exhaustive:false,uniqueRouteProven:false,limits:opt};
}
module.exports={scan,options};
