/* Bounded alternative route search. Actual physics, not a proof of uniqueness. */
'use strict';
const fair=require('./pulse-fairness.cjs'),STEP=1/240;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
function key(p){
 return [Math.round(p.y/5),Math.round(p.vy/30),+p.on,+!!p.rampSupport,p.orb,p.pad,p.gravity||1,p.size??32,Math.round((p.dash||0)/STEP),+p.held,Math.round(p.buffer/STEP),Math.round(p.boost/STEP),p.portalIndex,p.dual?Math.round(p.dual.y/5):'',p.dual?Math.round(p.dual.vy/30):'',p.dual?.mode??'',p.dual?.on?1:0].join(':');
}
function transitions(a,held){let count=0;for(const h of a){if(h!==held)count++;held=h}return count}
function material(node,duration){return node.far>=Math.max(1,Math.ceil(duration*.20))}
function unpack(node){const chunks=[];for(let n=node;n.parent;n=n.parent)chunks.push([n.h,n.n]);return fair.decode(chunks.reverse())}
function searchSection(ctx,level,actions,trace,index,{width=24,stride=12,budget=180000,includeSimilar=false}={}){
 const s=level.sections[index],start=trace.states.findIndex(p=>p.x>=s.start),next=trace.states.findIndex(p=>p.x>=s.end);
 if(start<0||next<=start)return {section:index,status:'missing-reference',expanded:0,witnesses:[]};
 const end=next,duration=end-start,referenceChanges=transitions(actions.slice(start,end),+trace.states[start].held);
 let expanded=0,steps=0,pruned=0;const witnesses=[],signatures=new Set(),strategies=[];
 for(const strategy of ['low-input','divergent']){
  let beam=[{p:{...trace.states[start],level},changes:0,far:0,maxDeviation:0,parent:null}],status='completed';
  const limit=Math.floor(budget/2);
  let spent=0;
  for(let at=start;at<end;at+=stride){
   const n=Math.min(stride,end-at),map=new Map();
   if(spent+beam.length*2*n>limit){status='budget-exhausted';beam=[];break}
   const rank=q=>strategy==='low-input'?q.changes*10-q.far*.005:q.changes*.35-q.far*.12-q.maxDeviation*.03;
   for(const node of beam)for(const h of [0,1]){
    const p={...node.p};let far=node.far,maxDeviation=node.maxDeviation;expanded++;
    for(let i=0;i<n&&!p.dead&&!p.win;i++){
     if(h&&!p.held)p.buffer=Math.max(p.buffer||0,5*STEP);
     ctx.PulseCampaign.step(p,!!h,STEP);spent++;steps++;
     const ref=trace.states[at+i+1],d=ref?Math.abs(p.y-ref.y):0;
     if(d>=48)far++;maxDeviation=Math.max(maxDeviation,d);
    }
    if(p.dead)continue;
    const candidate={p,changes:node.changes+(h!==+node.p.held?1:0),far,maxDeviation,parent:node,h,n};
    const k=key(p),old=map.get(k);
    if(!old||rank(candidate)<rank(old))map.set(k,candidate);
   }
   const ordered=[...map.values()].sort((a,b)=>rank(a)-rank(b));
   pruned+=Math.max(0,ordered.length-width);beam=ordered.slice(0,width);
   if(!beam.length){status='frontier-empty';break}
  }
  strategies.push({strategy,status,simulatedTicks:spent,finalStates:beam.length});
  for(const node of beam.slice(0,8)){
   if(node.p.x<s.end||(!includeSimilar&&!material(node,duration)))continue;
   const candidate=unpack(node);if(candidate.length!==duration)continue;
   const sig=candidate.join('');if(signatures.has(sig))continue;signatures.add(sig);
   const whole=actions.slice();for(let i=0;i<candidate.length;i++)whole[start+i]=candidate[i];
   // Replay from the beginning with actual current object indices. Only full wins qualify.
   if(!fair.run(ctx,level,whole).win)continue;
   const changes=transitions(candidate,+trace.states[start].held),reduction=referenceChanges?1-changes/referenceChanges:0;
   witnesses.push({strategy,startTick:start,endTick:end,route:fair.encode(candidate),fullWin:true,inputTransitions:changes,referenceTransitions:referenceChanges,reduction:Math.round(reduction*1000)/1000,farFraction:Math.round(node.far/duration*1000)/1000,maxDeviation:Math.round(node.maxDeviation),classification:referenceChanges>=6&&reduction>=.5?'simplification-candidate':'distinct-route'});
  }
 }
 witnesses.sort((a,b)=>b.reduction-a.reduction||b.farFraction-a.farFraction);
 return {section:index,mode:s.mode,status:strategies.some(s=>s.status==='budget-exhausted')?'budget-exhausted':strategies.some(s=>s.status==='completed')?'searched':'frontier-empty',referenceTransitions:referenceChanges,expanded,simulatedTicks:steps,pruned,strategies,witnesses:witnesses.slice(0,4)};
}
function scan(ctx,level,actions,trace,options={}){
 const sections=level.sections.map((_,i)=>searchSection(ctx,level,actions,trace,i,options));
 return {sections,expanded:sections.reduce((n,s)=>n+s.expanded,0),simulatedTicks:sections.reduce((n,s)=>n+(s.simulatedTicks||0),0),distinctRoutes:sections.reduce((n,s)=>n+s.witnesses.length,0),simplifications:sections.reduce((n,s)=>n+s.witnesses.filter(w=>w.classification==='simplification-candidate').length,0),exhaustive:false,uniqueRouteProven:false,limits:{width:options.width??24,stride:options.stride??12,budgetPerSection:options.budget??180000,strategies:2}};
}
module.exports={scan,searchSection,transitions};
