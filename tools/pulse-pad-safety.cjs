/* Sample every horizontal pad contact in a grounded state. Also test
   release, delayed release, and held input during the automatic flight.
   Once landed, release for 300 ms to test a usable recovery runway.
   This checks local consequences of pad activation, not arbitrary future inputs. */
'use strict';
const STEP=1/240;
function audit(ctx,level){
 const results=[];
 for(const [i,o] of level.objects.entries()){
  if(o.type!=='pad'||o.effect||o.mount==='ceiling')continue;
  const s=level.sections.find(s=>o.x>=s.start&&o.x<s.end);
  if(!['cube','robot'].includes(s.mode))continue;
  const surface=o.grid?o.y+o.h:372;
  for(let dx=-27;dx<=o.w-5;dx++)for(const hold of [0,12,36,72]){
   const p={...ctx.PulseCampaign.fresh(level,s.start),x:o.x+dx,y:surface-32,on:true,support:surface,vy:0,held:false,pad:-1,buffer:0,win:false,dead:false};
   // The pad must be contacted with no jump command; after contact, vary input.
   ctx.PulseCampaign.step(p,false,STEP);if(p.pad!==i)continue;
   let landed=false;
   for(let j=0;j<500&&!p.dead&&!p.win;j++){
    ctx.PulseCampaign.step(p,j<hold,STEP);
    if(p.on){landed=true;break;}
   }
   const landX=p.x;
   for(let j=0;j<72&&landed&&!p.dead&&!p.win;j++)ctx.PulseCampaign.step(p,false,STEP);
   results.push({pad:i,offset:dx,hold,landed,landX:Math.round(landX),safe:landed&&!p.dead});
  }
 }
 return {pads:new Set(results.map(r=>r.pad)).size,tested:results.length,unsafe:results.filter(r=>!r.safe),minLandingX:Math.min(...results.map(r=>r.landX)),maxLandingX:Math.max(...results.map(r=>r.landX))};
}
module.exports={audit};
