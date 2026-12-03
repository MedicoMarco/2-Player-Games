/* Counterfactual interaction audit. Never alters a playable level or its certificate.
   A full winning replay is evidence of a bypass; failed bounded search is not proof. */
'use strict';
const fair=require('./pulse-fairness.cjs'),required=require('./pulse-required-interactions.cjs'),STEP=1/240;
function integer(n,min,max){if(!Number.isInteger(n)||n<min||n>max)throw Error('Interaction necessity: invalid search limit');return n}
function options(raw={}){
 if(!raw||typeof raw!=='object'||Array.isArray(raw)||raw.strict!==undefined&&typeof raw.strict!=='boolean')throw Error('Interaction necessity: invalid options');
 return {strict:raw.strict===true,width:integer(raw.width??24,4,64),stride:integer(raw.stride??12,2,24),budget:integer(raw.budget??100000,1000,500000)};
}
function disabledLevel(level,indices){
 const set=new Set(indices);
 // Preserve indices so other interactions and the collision cursor stay valid.
 return {...level,objects:level.objects.map((o,i)=>set.has(i)?{...o,type:'deco'}:o)};
}
function stateKey(p){
 const q=b=>[b.mode,b.primaryMode??'',Math.round(b.y/4),Math.round(b.vy/24),+!!b.on,b.gravity??1,b.size??32,b.orb,b.pad,Math.round((b.boost||0)/STEP),Math.round((b.dash||0)/STEP),Math.round((b.buffer||0)/STEP),+!!b.held,b.portalIndex,b.support??'',+!!b.rampSupport].join(',');
 return q(p)+(p.dual?'/'+q(p.dual):'');
}
function tick(ctx,p,h){if(h&&!p.held)p.buffer=Math.max(p.buffer||0,5*STEP);ctx.PulseCampaign.step(p,!!h,STEP)}
function find(ctx,level,actions,trace,section,opt){
 const s=level.sections[section],start=Math.max(0,trace.states.findIndex(p=>p.x>=Math.max(0,s.start-80)));
 let end=trace.states.findIndex(p=>p.x>=Math.min(level.end,s.end+80));
 if(end<0)end=Math.min(trace.states.length,actions.length);
 if(end<=start)return {status:'missing-window',tests:0,simulatedTicks:0};
 let tests=0,steps=0;
 function check(segment,method){
  const next=actions.slice();for(let i=0;i<segment.length;i++)next[start+i]=segment[i];
  tests++;if(!fair.run(ctx,level,next).win)return null;
  return {status:'bypass-found',method,tests,simulatedTicks:steps,route:fair.encode(next),startTick:start,endTick:end};
 }
 const original=check(actions.slice(start,end),'unchanged-reference');if(original)return original;
 const prefix=ctx.PulseCampaign.fresh(level);
 for(let i=0;i<start&&!prefix.dead;i++)tick(ctx,prefix,actions[i]);
 if(prefix.dead)return {status:'prefix-failed',tests,simulatedTicks:steps};
 const duration=end-start;
 for(const h of [0,1]){const r=check(Array(duration).fill(h),'constant-section');if(r)return r}
 for(const period of [16,24,40,64,96,128])for(const duty of [.25,.5,.75])for(const phase of [0,.5]){
  const seg=Array.from({length:duration},(_,i)=>+((i+Math.floor(period*phase))%period<Math.floor(period*duty)));
  const r=check(seg,'periodic-section');if(r)return r;
 }
 // Search only the local window; preserve reference prefix and suffix.
 let beam=[{p:prefix,runs:[],changes:0}],status='searched';
 for(let at=start;at<end;at+=opt.stride){
  const n=Math.min(opt.stride,end-at),map=new Map();
  if(steps+beam.length*2*n>opt.budget){status='budget-exhausted';break}
  for(const node of beam)for(const h of [0,1]){
   const p={...node.p,...(node.p.dual?{dual:{...node.p.dual}}:{})};
   for(let j=0;j<n&&!p.dead&&!p.win;j++){tick(ctx,p,h);steps++}
   if(p.dead)continue;
   const candidate={p,runs:[...node.runs,[h,n]],changes:node.changes+(h!==+node.p.held?1:0)};
   const ref=trace.states[Math.min(at+n,trace.states.length-1)];
   candidate.cost=Math.abs(p.y-ref.y)*.025+Math.abs(p.vy-ref.vy)*.001+candidate.changes*.08;
   const k=stateKey(p),old=map.get(k);if(!old||candidate.cost<old.cost)map.set(k,candidate);
  }
  beam=[...map.values()].sort((a,b)=>a.cost-b.cost).slice(0,opt.width);
  if(!beam.length){status='frontier-empty';break}
  if(at+n===end)for(const node of beam){const r=check(fair.decode(node.runs),'bounded-local-search');if(r)return r}
 }
 return {status,tests,simulatedTicks:steps};
}
function scan(ctx,level,actions,trace,requirements,raw={}){
 const opt=options(raw),req=required.validate(level,requirements),groups=[];
 for(const r of req){
  const s=level.sections[r.section],indices=level.objects.flatMap((o,i)=>o.x>=s.start&&o.x<s.end&&o.type===r.type&&(r.effect===undefined||(o.effect??'normal')===r.effect)?[i]:[]);
  if(!indices.length){groups.push({requirement:r,indices,status:'missing-objects',tests:0,simulatedTicks:0});continue}
  const result=find(ctx,disabledLevel(level,indices),actions,trace,r.section,opt);
  groups.push({requirement:r,indices,...result});
 }
 return {groups,bypasses:groups.filter(g=>g.status==='bypass-found').length,incomplete:groups.some(g=>['missing-objects','missing-window','prefix-failed','budget-exhausted'].includes(g.status)),tests:groups.reduce((n,g)=>n+g.tests,0),simulatedTicks:groups.reduce((n,g)=>n+g.simulatedTicks,0),limits:opt,scope:'all-matching-objects-disabled; reference-prefix-and-suffix; nominal-delay',exhaustive:false,necessityProven:false};
}
module.exports={scan,options,disabledLevel};
