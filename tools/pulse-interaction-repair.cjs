/* Repair counterfactual interaction bypasses on an authored blueprint.
   Prefer modifying existing geometry; never weaken the required interactions. */
'use strict';
const authored=require('./pulse-authored-level.cjs'),fair=require('./pulse-fairness.cjs'),necessity=require('./pulse-interaction-necessity.cjs'),structures=require('./pulse-structure-repair.cjs');
const clone=v=>JSON.parse(JSON.stringify(v));
function integer(n,min,max){if(!Number.isInteger(n)||n<min||n>max)throw Error('Interaction repair: invalid limit');return n}
function options(raw={}){
 if(!raw||typeof raw!=='object'||Array.isArray(raw))throw Error('Interaction repair: invalid options');
 return {maxRepairs:integer(raw.maxRepairs??3,0,10),maxCandidates:integer(raw.maxCandidates??48,1,160),maxCertifications:integer(raw.maxCertifications??8,1,32)};
}
function proposals(config,level,group,limit){
 const section=group.requirement.section,s=level.sections[section],b=config.blueprint.sections[section],length=s.end-s.start,out=[],seen=new Set();
 function add(c){const k=JSON.stringify(c);if(!seen.has(k)&&out.length<limit){seen.add(k);out.push({section,...c})}}
 // Expand either boundary of the existing gap. Dash routes may preserve
 // height while ordinary jumps need a nearby landing surface.
 const gaps=b.gaps??[];
 for(const [index,before] of gaps.entries())for(const left of [32,24,16,8,0])for(const right of [20,32,12,24,8,0]){
  if(!left&&!right)continue;
  const gap={...before,x:before.x-left,w:before.w+left+right};
  if(gap.x<48||gap.x+gap.w>length-48||gaps.some((g,i)=>i!==index&&g.x<gap.x+gap.w&&g.x+g.w>gap.x))continue;
  add({kind:'widen-gap',index,before,gap});
 }
 for(const [index,before] of (b.objects??[]).entries())for(const v of structures.variants(before)){
  const o=v.object;if(o.x<48||o.x+o.w>length-48||o.y<54||o.y+o.h>372)continue;
  const overlap=(a,b)=>a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y;
  const world={...o,x:o.x+s.start},oldWorld={...before,x:before.x+s.start};
  const geometry=[...level.objects,...level.movingHazards,...level.movingPlatforms,...level.physicalHazards].filter(q=>q.type!=='deco'&&!(q.type===before.type&&q.x===oldWorld.x&&q.y===before.y&&q.w===before.w&&q.h===before.h));
  if(geometry.some(q=>overlap(world,q)&&!overlap(oldWorld,q)))continue;
  add({kind:v.kind,index,before,object:o});
 }
 return out;
}
function apply(config,c){
 if(c.kind!=='widen-gap')return structures.apply(config,c);
 const next=clone(config),gaps=next.blueprint.sections[c.section]?.gaps;
 if(!gaps||JSON.stringify(gaps[c.index])!==JSON.stringify(c.before))throw Error('Interaction repair: stale gap');
 gaps[c.index]=clone(c.gap);return next;
}
function score(q){return q.bypasses}
function key(g){return JSON.stringify(g.requirement)}
function repair(ctx,input,raw={}){
 const opt=options(raw),diagnostics=necessity.options({...input.interactionNecessity,strict:false});
 if(!input.requiredInteractions?.length)throw Error('Interaction repair: requirements missing');
 let config={...clone(input),interactionNecessity:diagnostics},artifact=authored.certify(ctx,config);
 config.blueprint.route=artifact.certificate.route;
 let report=artifact.quality.interactionNecessity;
 const before=score(report),changes=[];let attempted=0,certifications=0;
 for(let round=0;round<opt.maxRepairs&&score(report)&&!report.incomplete;round++){
  let accepted=false;
  const oldKeys=new Set(report.groups.filter(g=>g.status==='bypass-found').map(key));
  outer:for(const g of report.groups.filter(g=>g.status==='bypass-found')){
   for(const c of proposals(config,artifact.level,g,opt.maxCandidates)){
    if(attempted>=opt.maxCandidates||certifications>=opt.maxCertifications)break outer;
    attempted++;
    const next=apply(config,c),basic={...next};delete basic.interactionNecessity;
    let compiled;
    try{compiled=authored.compile(ctx,basic)}catch(_){continue}
    const l=compiled.level,s=l.sections[g.requirement.section],r=g.requirement;
    // Locate the objects by type/effect and section again; edits can reorder indices.
    const indices=l.objects.flatMap((o,i)=>o.x>=s.start&&o.x<s.end&&o.type===r.type&&(r.effect===undefined||(o.effect??'normal')===r.effect)?[i]:[]);
    if(fair.run(ctx,necessity.disabledLevel(l,indices),fair.decode(g.route)).win)continue;
    const actions=fair.decode(artifact.certificate.route);
    if(!Array.from({length:artifact.certificate.lag+1},(_,delay)=>fair.run(ctx,l,actions,delay).win).every(Boolean))continue;
    let cheap;
    try{cheap=authored.certify(ctx,basic)}catch(_){continue}
    if(cheap.quality.nearTimingPassRatio<artifact.quality.nearTimingPassRatio||cheap.quality.edgeShiftPassed<artifact.quality.edgeShiftPassed||cheap.quality.shortcutAudit.sectionBypasses>artifact.quality.shortcutAudit.sectionBypasses)continue;
    // Deep diagnostics, if configured, cannot become worse.
    const prevDeep=artifact.quality.deepShortcutAudit,nextDeep=cheap.quality.deepShortcutAudit;
    if(prevDeep&&(nextDeep.incomplete||nextDeep.periodicFullWins>prevDeep.periodicFullWins||nextDeep.simplifications>prevDeep.simplifications))continue;
    certifications++;
    let a;try{a=authored.certify(ctx,next)}catch(_){continue}
    const q=a.quality.interactionNecessity;
    if(q.incomplete||score(q)>=score(report)||q.groups.some(g=>g.status==='bypass-found'&&!oldKeys.has(key(g))))continue;
    changes.push({...c,bypassesBefore:score(report),bypassesAfter:score(q)});
    config=next;artifact=a;report=q;accepted=true;break outer;
   }
  }
  if(!accepted)break;
 }
 const strictPassed=!report.incomplete&&score(report)===0&&report.groups.length>0;
 if(strictPassed){config.interactionNecessity={...diagnostics,strict:true};artifact=authored.certify(ctx,config)}
 return {config,artifact,repair:{before,after:score(report),attempted,certifications,accepted:changes.length,changes,strictPassed,incomplete:report.incomplete,exhaustive:false}};
}
module.exports={repair,options,proposals,apply};
if(require.main===module){
 const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
 const [input,output]=process.argv.slice(2);
 if(!input||!output||path.resolve(input)===path.resolve(output))throw Error('Usage: node tools/pulse-interaction-repair.cjs INPUT.json NEW_OUTPUT.json');
 const ctx=vm.createContext({});ctx.window=ctx;
 for(const n of ['architecture','level-layouts','verified-layouts','campaign'])vm.runInContext(fs.readFileSync(path.join(__dirname,'../pulse-circuit',n+'.js'),'utf8'),ctx);
 const r=repair(ctx,JSON.parse(fs.readFileSync(input,'utf8')));
 fs.writeFileSync(output,JSON.stringify(r.config,null,2)+'\n',{flag:'wx'});
 console.log(JSON.stringify(r.repair,null,2));
}
