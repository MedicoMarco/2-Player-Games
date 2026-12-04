/* Test independent timing of successive isolated ground jumps.
A sampled first jump counts only when the player clears the obstacle and is
grounded again at the recovery marker. Each second jump is then varied
independently from that actual state, without resetting physics. */
'use strict';
const STEP=1/240;
function audit(ctx,level){
 const first=level.sections[0],cases=[];
 // The first two ground spikes are intentionally separated by a flat recovery runway.
 const spikes=level.objects.filter(o=>o.type==='spike'&&o.y===342&&o.x>=first.start&&o.x<first.end);
 if(spikes.length<2)throw Error('Missing opening recovery pair');
 const [a,b]=spikes,marker=a.x+a.w+120,end=b.x+b.w+120;
 if(marker>=b.x-110)throw Error('Opening recovery runway too short');
 const tick=(p,h)=>{if(h&&!p.held)p.buffer=Math.max(p.buffer||0,5*STEP);ctx.PulseCampaign.step(p,h,STEP)};
 function segment(start,stop,pressX){
  const p={...start,level};let pressed=false,n=0;
  while(p.x<stop&&!p.dead&&!p.win){
   if(!pressed&&p.x>=pressX){pressed=true;n=8;}
   tick(p,n>0);if(n>0)n--;
  }
  return p;
 }
 const start=ctx.PulseCampaign.fresh(level);
 for(let offset=36;offset<=116;offset+=4){
  const p=segment(start,marker,a.x-offset);
  if(p.dead||!p.on||p.support!==372)continue;
  const second=[];
  for(let off=36;off<=116;off+=4){const q=segment(p,end,b.x-off);if(!q.dead&&q.on&&q.support===372)second.push(off);}
  cases.push({firstOffset:offset,secondOptions:second.length});
 }
 return {firstSuccessful:cases.length,firstTrapped:cases.filter(q=>!q.secondOptions).length,minSecondOptions:cases.length?Math.min(...cases.map(q=>q.secondOptions)):0,firstWindowMs:cases.length?(cases.at(-1).firstOffset-cases[0].firstOffset)/first.speed*1000:0,runway:Math.round(b.x-a.x-a.w),cases};
}
module.exports={audit};
