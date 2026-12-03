/* Verify that authored mechanics are actually activated, not just present.
   Count distinct objects per delay; repeated activation cannot inflate coverage. */
'use strict';
const STEP=1/240;
function validate(level,requirements){
 if(!Array.isArray(requirements)||requirements.length>128)throw Error('Interaction requirements: expected at most 128 entries');
 return requirements.map(r=>{
  if(!r||!Number.isInteger(r.section)||r.section<0||r.section>=level.sections.length||!['orb','pad'].includes(r.type)||r.effect!==undefined&&!['normal','reverse','gravity','dash','gravityDash','teleport'].includes(r.effect)||!Number.isInteger(r.min??1)||(r.min??1)<1||(r.min??1)>1000)throw Error('Interaction requirements: invalid entry');
  if(r.type==='pad'&&r.effect!==undefined&&!['normal','gravity'].includes(r.effect))throw Error('Interaction requirements: invalid pad effect');
  return {...r,min:r.min??1};
 });
}
function scan(ctx,level,actions,lag,requirements){
 const req=validate(level,requirements),runs=[];
 for(let delay=0;delay<=lag;delay++){
  const p=ctx.PulseCampaign.fresh(level),events=[],seen=new Set(),modes=new Set();
  for(let i=0;i<actions.length&&!p.dead&&!p.win;i++){
   const prev=[{orb:p.orb,pad:p.pad},p.dual?{orb:p.dual.orb,pad:p.dual.pad}:null];
   const held=i>=delay&&!!actions[i-delay];
   if(held&&!p.held)p.buffer=Math.max(p.buffer||0,5*STEP);
   ctx.PulseCampaign.step(p,held,STEP);
   if(p.dead)break;
   const bodies=[p,p.dual];
   for(let b=0;b<bodies.length;b++){
    const body=bodies[b];if(!body)continue;
    modes.add(b===0?ctx.PulseCampaign.bodyMode(body):body.mode);
    for(const type of ['orb','pad']){
     const index=body[type],o=level.objects[index];
     if(index===prev[b]?.[type]||!o||o.type!==type)continue;
     const key=type+':'+index;if(seen.has(key))continue;seen.add(key);
     const section=level.sections.findIndex(s=>o.x>=s.start&&o.x<s.end);
     events.push({section,type,index,effect:o.effect??'normal',body:b,tick:i+1});
    }
   }
  }
  const counts=req.map(r=>events.filter(e=>e.section===r.section&&e.type===r.type&&(r.effect===undefined||e.effect===r.effect)).length);
  runs.push({delay,win:!!p.win,modes:[...modes],events,counts,passed:!!p.win&&counts.every((n,i)=>n>=req[i].min)});
 }
 return {requirements:req,runs,passed:runs.every(r=>r.passed),scope:'certified-route-and-delays',exhaustive:false};
}
module.exports={scan,validate};
