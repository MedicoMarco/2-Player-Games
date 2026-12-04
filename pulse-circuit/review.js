/* Read-only reference playback, using the exact campaign physics and renderer. */
(function(root){
'use strict';
const STEP=1/240,MAX=100000;
function replay(campaign,level,certificate,delay=0){
 if(!level||!certificate||!Array.isArray(certificate.route)||!Number.isInteger(delay)||delay<0||delay>8||!Number.isInteger(certificate.lag)||delay>certificate.lag)throw Error('Invalid review replay');
 let count=0;
 for(const run of certificate.route){
  if(!Array.isArray(run)||run.length!==2||![0,1].includes(run[0])||!Number.isInteger(run[1])||run[1]<1||(count+=run[1])>MAX)throw Error('Invalid review input sequence');
 }
 if(!count)throw Error('Empty review input sequence');
 const actions=new Uint8Array(count);
 let offset=0;
 for(const [h,n] of certificate.route){actions.fill(h,offset,offset+n);offset+=n}
 let state=campaign.fresh(level),tick=0;
 function seek(target){
  if(!Number.isFinite(target))throw Error('Invalid review position');
  target=Math.max(0,Math.min(count,Math.floor(target)));
  if(target<tick){state=campaign.fresh(level);tick=0}
  while(tick<target&&!state.dead&&!state.win){
   const h=tick>=delay?actions[tick-delay]:0;
   if(h&&!state.held)state.buffer=Math.max(state.buffer||0,STEP*5);
   campaign.step(state,!!h,STEP);tick++;
  }
  return {state,tick,held:tick>delay?!!actions[tick-1-delay]:false,finished:!!(state.dead||state.win||tick===count)};
 }
 return {length:count,seek};
}
function catalog(campaign,registry,verified){
 const list=[];
 for(const e of [...(registry?.entries??[]),...(campaign.BONUS_HISTORY??[]),...(campaign.BONUS_ENTRIES??[])])list.push({label:'Entwurf '+(e.slot+1)+' · r'+e.revision+' · '+e.artifact.level.name,level:e.artifact.level,certificate:e.artifact.certificate,quality:e.artifact.quality});
 for(const [i,l] of campaign.LEGACY_LEVELS.entries()){const v=verified?.levels?.[i];if(v?.route)list.push({label:'Original '+(i+1)+' · '+l.name,level:l,certificate:v})}
 return list;
}
root.PulseReview={replay,catalog,STEP};
})(typeof window==='object'?window:globalThis);
