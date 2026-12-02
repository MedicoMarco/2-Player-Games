/* Remove misleading inactive interactions without changing the certified gameplay. */
'use strict';
const fair=require('./pulse-fairness.cjs'),interaction=require('./pulse-interaction-audit.cjs'),local=require('./pulse-shortcut-repair.cjs');
function activationSignature(level,run){
 return [...run.used.entries()].map(([index,tick])=>({object:level.objects[index],tick}));
}
function sameActivations(a,b){
 return a.length===b.length&&a.every((v,i)=>v.object===b[i].object&&v.tick===b[i].tick);
}
function clean(ctx,base,tuned,{maxRemovals=8}={}){
 let level=base,t=tuned,attempted=0;
 const changes=[],rejected=[];
 // Re-evaluate the exact physical object after every accepted deletion; indices shift.
 const potential=base.objects.filter(o=>o.type==='orb'||o.type==='pad');
 for(const object of potential){
  if(changes.length>=maxRemovals)break;
  const index=level.objects.indexOf(object);if(index<0)continue;
  const refs=Array.from({length:t.certificate.lag+1},(_,delay)=>interaction.activations(ctx,level,t.actions,delay));
  if(refs.some(r=>!r.win))throw Error('Interaction cleanup requires a valid reference');
  if(refs.some(r=>r.used.has(index)))continue;
  if(object.required===true){rejected.push({type:object.type,x:object.x,y:object.y,reason:'explicitly-required'});continue}
  attempted++;
  const next={...level,objects:level.objects.filter((_,i)=>i!==index)};
  const fail=reason=>rejected.push({type:object.type,x:object.x,y:object.y,reason});
  if(next.sections.some(s=>!next.objects.some(o=>o.x>=s.start&&o.x<s.end))){fail('empty-section');continue}
  const newRefs=refs.map((_,d)=>interaction.activations(ctx,next,t.actions,d));
  if(newRefs.some((r,d)=>!r.win||!sameActivations(activationSignature(level,refs[d]),activationSignature(next,r)))){fail('reference-activation-changed');continue}
  const trace=fair.trace(ctx,next,t.actions);
  if(!trace.win||trace.elevatedTicks!==t.trace.elevatedTicks||trace.rampContactTicks!==t.trace.rampContactTicks||trace.flightRange!==t.trace.flightRange){fail('reference-geometry-changed');continue}
  // Preserve every reference position, not merely completion.
  if(trace.states.length!==t.trace.states.length||trace.states.some((p,i)=>{const q=t.trace.states[i];return p.x!==q.x||p.y!==q.y||p.vy!==q.vy||p.mode!==q.mode||p.on!==q.on})){fail('reference-trajectory-changed');continue}
  const selected=t.audit.probes.filter(p=>p.delta===-2).map(({tick,section,x,mode})=>({tick,section,x,mode}));
  const audit=fair.audit(ctx,next,t.actions,trace,selected);
  if(t.audit.probes.some(p=>p.win&&!audit.probes.some(q=>q.tick===p.tick&&q.delta===p.delta&&q.win))){fail('timing-regression');continue}
  const prev=fair.shortcuts(ctx,level,t.actions,t.trace),after=fair.shortcuts(ctx,next,t.actions,trace);
  const oldKeys=new Set(prev.sections.flatMap(s=>s.possibleBypasses.map(p=>s.section+':'+p)));
  if(after.sections.some(s=>s.possibleBypasses.some(p=>!oldKeys.has(s.section+':'+p)))){fail('new-simple-bypass');continue}
  const constant=[0,1].map(h=>fair.run(ctx,next,Array(t.actions.length).fill(h)).win);
  if(constant.some(Boolean)){fail('constant-input-bypass');continue}
  changes.push({type:object.type,x:object.x,y:object.y,previousIndex:index,reason:'unused-in-all-certified-references'});
  level=next;
  t={...t,trace,audit,certificate:{...t.certificate,objects:next.objects,practiceStarts:trace.practiceStarts,practiceGuide:trace.practiceGuide},report:local.reportFor(next,t.report,trace)};
 }
 return {level,tuned:t,cleanup:{attempted,removed:changes.length,changes,rejected,scope:'unused-only',remainingInteractions:level.objects.filter(o=>o.type==='orb'||o.type==='pad').length}};
}
module.exports={clean};
