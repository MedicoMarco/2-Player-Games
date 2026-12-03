/* Counterfactual interaction audit. Object indices stay stable during suppression. */
'use strict';
const fair=require('./pulse-fairness.cjs'),alt=require('./pulse-alternative-search.cjs');
function disabled(level,index){return {...level,objects:level.objects.map((o,i)=>i===index?{...o,type:'deco'}:o)}}
function activations(ctx,level,actions,delay=0){
 const p=ctx.PulseCampaign.fresh(level),used=new Map();let orb=p.orb,pad=p.pad;
 for(let i=0;i<actions.length&&!p.dead&&!p.win;i++){
  const h=i>=delay?actions[i-delay]:0;
  if(h&&!p.held)p.buffer=Math.max(p.buffer||0,5/240);
  ctx.PulseCampaign.step(p,!!h,1/240);
  for(const [index,previous,type] of [[p.orb,orb,'orb'],[p.pad,pad,'pad']]){
   if(index!==previous&&index>=0&&level.objects[index]?.type===type&&!used.has(index))used.set(index,i);
  }
  orb=p.orb;pad=p.pad;
 }
 return {win:p.win,used};
}
function scan(ctx,level,certificate,{maxSearches=4,width=16,stride=8}={}){
 const actions=fair.decode(certificate.route),trace=fair.trace(ctx,level,actions);
 if(!trace.win)throw Error('Interaction audit needs a winning reference');
 const refs=Array.from({length:certificate.lag+1},(_,delay)=>activations(ctx,level,actions,delay));
 if(refs.some(r=>!r.win))throw Error('Interaction audit delayed reference failed');
 const items=[];let searches=0,tests=0;
 for(const [index,o] of level.objects.entries()){
  if(o.type!=='orb'&&o.type!=='pad')continue;
  const section=level.sections.findIndex(s=>o.x>=s.start&&o.x<s.end);
  const usedDelays=refs.map((r,d)=>r.used.has(index)?d:-1).filter(d=>d>=0);
  const muted=disabled(level,index),passes=[];
  for(let d=0;d<=certificate.lag;d++){tests++;if(fair.run(ctx,muted,actions,d).win)passes.push(d)}
  let status=passes.length?'bypass-confirmed':'reference-dependent',witness=passes.length?{kind:'reference',delay:passes[0]}:null,searchStatus='not-run';
  if(!witness&&section>=0&&searches<maxSearches){
   searches++;
   const result=alt.searchSection(ctx,muted,actions,trace,section,{width,stride,budget:100000,includeSimilar:true});
   searchStatus=result.status;
   for(const w of result.witnesses){
    const candidate=actions.slice();candidate.splice(w.startTick,w.endTick-w.startTick,...fair.decode(w.route));
    tests++;
    if(fair.run(ctx,muted,candidate).win){
     status='bypass-confirmed';witness={kind:'alternative',startTick:w.startTick,endTick:w.endTick,route:w.route};break;
    }
   }
  }
  items.push({index,type:o.type,effect:o.effect??'jump',mount:o.mount??'floor',x:o.x,y:o.y,section,usedDelays,referenceActivationTick:refs[0].used.get(index)??null,referencePassesWithout:passes,status,witness,searchStatus});
 }
 return {items,tests,searches,unused:items.filter(i=>!i.usedDelays.length).length,confirmedOptional:items.filter(i=>i.status==='bypass-confirmed').length,referenceDependent:items.filter(i=>i.status==='reference-dependent').length,necessityProven:false,exhaustive:false};
}
module.exports={scan,disabled,activations};
