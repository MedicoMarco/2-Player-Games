/* Unified campaign-quality diagnostics and bounded repair. No live writes. */
'use strict';
const authored=require('./pulse-authored-level.cjs'),deep=require('./pulse-deep-shortcuts.cjs'),necessity=require('./pulse-interaction-necessity.cjs'),shortcuts=require('./pulse-authored-repair.cjs'),interactions=require('./pulse-interaction-repair.cjs');
const clone=v=>JSON.parse(JSON.stringify(v));
function options(raw={}){
 if(!raw||typeof raw!=='object'||Array.isArray(raw))throw Error('Quality pipeline: invalid options');
 const rounds=raw.rounds??1;
 if(!Number.isInteger(rounds)||rounds<0||rounds>4)throw Error('Quality pipeline: invalid rounds');
 const shortcutRepair=raw.shortcutRepair??{maxRepairs:1,maxCandidates:24,maxCertifications:2},interactionRepair=raw.interactionRepair??{maxRepairs:1,maxCandidates:24,maxCertifications:2};
 shortcuts.options(shortcutRepair);interactions.options(interactionRepair);
 return {rounds,shortcutRepair,interactionRepair};
}
function diagnosticConfig(input){
 const c=clone(input);
 if(!c.blueprint)throw Error('Quality pipeline: blueprint required');
 c.minTimingPass=Math.max(.7,c.minTimingPass??.7);c.blueprint.lag=Math.max(4,c.blueprint.lag??6);
 c.strictShortcuts=false;
 c.deepShortcuts=deep.options({...c.deepShortcuts,strict:false});
 if(c.requiredInteractions?.length)c.interactionNecessity=necessity.options({...c.interactionNecessity,strict:false});
 else if(c.interactionNecessity!==undefined)throw Error('Quality pipeline: interaction requirements missing');
 return c;
}
function summarize(a){
 const q=a.quality,d=q.deepShortcutAudit,n=q.interactionNecessity,blockers=[];
 if(q.referenceReplayPasses<5||q.nearTimingPassRatio<.7)blockers.push('timing');
 if(q.constantInputBypasses.some(Boolean))blockers.push('constant-input');
 if(q.shortcutAudit.sectionBypasses)blockers.push('simple-shortcuts');
 if(!d||d.incomplete)blockers.push('deep-search-incomplete');
 if(d?.periodicFullWins)blockers.push('periodic-shortcuts');
 if(d?.simplifications)blockers.push('simplified-routes');
 if(q.requiredInteractions&&!q.requiredInteractions.passed)blockers.push('interaction-activation');
 if(q.requiredInteractions?.requirements.length&&(!n||n.incomplete))blockers.push('interaction-search-incomplete');
 if(n?.bypasses)blockers.push('interaction-bypasses');
 return {blockers,timing:q.nearTimingPassRatio,edgeShiftPassed:q.edgeShiftPassed,replays:q.referenceReplayPasses,checkpoints:q.checkpointReplayPasses,simple:q.shortcutAudit.sectionBypasses,periodic:d?.periodicFullWins??0,simplifications:d?.simplifications??0,interactionBypasses:n?.bypasses??0,incomplete:!d||d.incomplete||!!n?.incomplete};
}
const metrics=['simple','periodic','simplifications','interactionBypasses'];
function improves(a,b){
 return !b.incomplete&&b.timing>=a.timing&&b.edgeShiftPassed>=a.edgeShiftPassed&&b.replays>=a.replays&&b.checkpoints>=a.checkpoints&&metrics.every(k=>b[k]<=a[k])&&metrics.some(k=>b[k]<a[k]);
}
function run(ctx,input,raw={}){
 const opt=options(raw);
 let config=diagnosticConfig(input),artifact=authored.certify(ctx,config);
 config.blueprint.route=artifact.certificate.route;
 const initial=summarize(artifact),history=[];let current=initial;
 for(let round=0;round<opt.rounds&&!current.incomplete&&current.blockers.length;round++){
  let changed=false;
  for(const [kind,needed,worker,limits] of [
   ['interactions',()=>current.interactionBypasses>0,interactions,opt.interactionRepair],
   ['shortcuts',()=>current.simple+current.periodic+current.simplifications>0,shortcuts,opt.shortcutRepair]
  ]){
   if(!needed())continue;
   const candidate=worker.repair(ctx,diagnosticConfig(config),limits),next=summarize(candidate.artifact);
   const accepted=improves(current,next);
   history.push({round,kind,accepted,before:current,after:next,repair:candidate.repair});
   if(accepted){config=candidate.config;artifact=candidate.artifact;current=next;changed=true}
  }
  if(!changed)break;
 }
 let certified=false;
 if(current.blockers.length===0){
  config.strictShortcuts=true;config.deepShortcuts={...config.deepShortcuts,strict:true};
  if(config.requiredInteractions?.length)config.interactionNecessity={...config.interactionNecessity,strict:true};
  artifact=authored.certify(ctx,config);current=summarize(artifact);certified=current.blockers.length===0;
 }
 return {config,artifact,report:{initial,final:current,history,certified,readyForVisualReview:certified,readyForRelease:false,manualPlaytestRequired:true,uniqueRouteProven:false}};
}
module.exports={run,options,summarize,improves,diagnosticConfig};
if(require.main===module){
 const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
 const [input,output,rounds]=process.argv.slice(2);
 if(!input||!output||path.resolve(input)===path.resolve(output))throw Error('Usage: node tools/pulse-quality-pipeline.cjs INPUT.json NEW_OUTPUT.json [rounds]');
 const ctx=vm.createContext({});ctx.window=ctx;
 for(const n of ['architecture','level-layouts','verified-layouts','campaign'])vm.runInContext(fs.readFileSync(path.join(__dirname,'../pulse-circuit',n+'.js'),'utf8'),ctx);
 const r=run(ctx,JSON.parse(fs.readFileSync(input,'utf8')),rounds===undefined?{}:{rounds:Number(rounds)});
 fs.writeFileSync(output,JSON.stringify(r.config,null,2)+'\n',{flag:'wx'});
 console.log(JSON.stringify(r.report,null,2));
 if(!r.report.certified)process.exitCode=2;
}
