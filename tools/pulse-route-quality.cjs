/* Bounded audit of material path bypasses and timing tolerance.
   Run: node tools/pulse-route-quality.cjs [level name]
   Does not treat minor timing differences as cheats or prove uniqueness. */
'use strict';
const fair=require('./pulse-fairness.cjs'),alt=require('./pulse-alternative-search.cjs'),STEP=1/240;
function auditSection(ctx,level,actions,trace,index,{beam=true}={}){
 const s=level.sections[index],start=trace.states.findIndex(p=>p.x>=s.start),end=trace.states.findIndex(p=>p.x>=s.end);
 if(start<0||end<=start)return {section:index,status:'missing-reference'};
 const reference=actions.slice(start,end),rc=alt.transitions(reference,+trace.states[start].held),seen=new Set(),witnesses=[];
 function check(seg,label){
  const signature=seg.join('');if(seen.has(signature)||seg.every((h,i)=>h===reference[i]))return;seen.add(signature);
  const a=actions.slice();for(let i=0;i<seg.length;i++)a[start+i]=seg[i];
  const r=fair.run(ctx,level,a,0,trace.states[start],start,s.end);if(!r.reached)return;
  let p={...trace.states[start],level},far=0,maxDeviation=0;
  for(let i=start;i<end&&!p.dead&&!p.win;i++){
   const h=a[i];if(h&&!p.held)p.buffer=Math.max(p.buffer||0,5*STEP);
   ctx.PulseCampaign.step(p,!!h,STEP);const d=Math.abs(p.y-(trace.states[i+1]?.y??p.y));if(d>=48)far++;maxDeviation=Math.max(maxDeviation,d);
  }
  const changes=alt.transitions(seg,+trace.states[start].held),fraction=far/(end-start),reduction=rc?1-changes/rc:0;
  if(fraction<.20&&!(rc>=6&&reduction>=.5))return;
  witnesses.push({policy:label,startTick:start,endTick:end,route:fair.encode(seg),farFraction:+fraction.toFixed(3),maxDeviation:Math.round(maxDeviation),inputReduction:+reduction.toFixed(3),fullWin:fair.run(ctx,level,a).win});
 }
 for(const h of [0,1])check(reference.map(()=>h),'constant-'+h);
 for(const period of [8,12,16,24,32,40,48,64,80,96,120,160,240])for(const duty of [.25,.5,.75])for(const phase of [0,.5])check(reference.map((_,i)=>((i+Math.floor(period*phase))%period)<Math.max(1,Math.floor(period*duty))?1:0),'period-'+period+'-'+duty+'-'+phase);
 let beamStatus='disabled';if(beam){const r=alt.searchSection(ctx,level,actions,trace,index,{width:12,stride:24,budget:90000});beamStatus=r.status;for(const w of r.witnesses)check(fair.decode(w.route),'beam-'+w.strategy);}
 const edges=trace.edges.filter(e=>e.section===index),probes=fair.audit(ctx,level,actions,trace,edges,[4,8]),timing=r=>{const p=probes.probes.filter(e=>Math.abs(e.delta)===r&&e.reason!=='adjacent-input');return {passed:p.filter(e=>e.win).length,total:p.length,failed:p.filter(e=>!e.win).map(e=>({tick:e.tick,x:Math.round(e.x),delta:e.delta,failureX:e.failureX}))}};
 return {section:index,chapter:s.chapter,mode:s.mode,tests:seen.size,beamStatus,referenceTransitions:rc,materialLocalBypasses:witnesses.length,materialFullWins:witnesses.filter(w=>w.fullWin).length,witnesses,timing4:timing(4),timing8:timing(8)};
}
function scan(ctx,level,actions,options={}){
 const trace=fair.trace(ctx,level,actions);if(!trace.win)throw Error('reference failed');
 const end=fair.run(ctx,level,actions);const t={...trace,states:[...trace.states,end.p]};
 const indices=options.indices??level.sections.map((_,i)=>i);
 return {name:level.name,sections:indices.map(i=>auditSection(ctx,level,actions,t,i,options)),exhaustive:false,uniqueRouteProven:false};
}
module.exports={scan,auditSection};
if(require.main===module){
 const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),ctx=vm.createContext({});ctx.window=ctx;
 for(const n of ['architecture','level-layouts','verified-layouts','authored-campaign','campaign'])vm.runInContext(fs.readFileSync(path.join(__dirname,'../pulse-circuit',n+'.js'),'utf8'),ctx);
 const entries=ctx.PulseCampaign.BONUS_ENTRIES.filter(e=>!process.argv[2]||e.config.name===process.argv[2]);
 if(!entries.length)throw Error('Unknown bonus level');
 for(const e of entries){const result=scan(ctx,e.artifact.level,fair.decode(e.artifact.certificate.route));console.log(JSON.stringify({slot:e.slot,revision:e.revision,...result}));}
}
