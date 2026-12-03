/* Bounded witness-guided repair of authored blueprints, not live levels.
   Every accepted edit is recompiled and certified with the original input. */
'use strict';
const authored=require('./pulse-authored-level.cjs'),fair=require('./pulse-fairness.cjs'),deep=require('./pulse-deep-shortcuts.cjs');
const structures=require('./pulse-structure-repair.cjs');
const clone=v=>JSON.parse(JSON.stringify(v));
const STEP=1/240;
function integer(n,min,max){if(!Number.isInteger(n)||n<min||n>max)throw Error('Authored repair: invalid limit');return n}
function options(raw={}){
 if(!raw||typeof raw!=='object'||Array.isArray(raw))throw Error('Authored repair: invalid options');
 if(raw.strategy!==undefined&&!['add','structures','mixed'].includes(raw.strategy))throw Error('Authored repair: invalid strategy');
 if(raw.sections!==undefined&&(!Array.isArray(raw.sections)||!raw.sections.length||raw.sections.some(n=>!Number.isInteger(n)||n<0||n>63)))throw Error('Authored repair: invalid sections');
 return {sections:raw.sections===undefined?null:[...new Set(raw.sections)],strategy:raw.strategy??'mixed',maxRepairs:integer(raw.maxRepairs??4,0,12),maxCandidates:integer(raw.maxCandidates??48,1,160),maxCertifications:integer(raw.maxCertifications??8,1,32)};
}
const score=q=>q.periodicFullWins+q.simplifications;
const keys=q=>new Set(q.sections.flatMap(s=>s.fullWins.map(w=>s.section+':'+w.policy)));
function witnesses(q){
 return q.sections.flatMap(s=>[...s.fullWins,...s.witnesses.filter(w=>w.classification==='simplification-candidate')].map(w=>({...w,section:s.section})));
}
function bodies(p){return p.dual?[p,p.dual]:[p]}
function proposals(ctx,level,actions,trace,report,limit){
 const geometry=[...level.objects,...level.movingHazards,...level.movingPlatforms,...level.physicalHazards].filter(o=>o.type!=='deco');
 const result=[],seen=new Set(),ws=witnesses(report);
 for(const w of ws){
  const sec=level.sections[w.section],p={...trace.states[w.startTick],level},segment=fair.decode(w.route),ranked=[];
  for(let i=0;i<segment.length&&!p.dead&&!p.win;i++){
   const h=segment[i];if(h&&!p.held)p.buffer=Math.max(p.buffer||0,5*STEP);
   ctx.PulseCampaign.step(p,!!h,STEP);
   const ref=trace.states[w.startTick+i+1];if(!ref||p.dead)continue;
   for(const body of bodies(p)){
    const d=Math.min(...bodies(ref).map(r=>Math.abs(body.y-r.y)));
    if(d>=14)ranked.push({x:p.x,y:body.y,size:body.size??32,d});
   }
  }
  ranked.sort((a,b)=>b.d-a.d);
  // Interleave distinct X locations so a narrow timing cluster cannot use the entire budget.
  const bins=new Set();let made=0;
  for(const p of ranked){
   const bin=Math.floor(p.x/24);if(bins.has(bin))continue;bins.add(bin);
   for(const size of [24,16,12]){
    const x=Math.round((p.x+(p.size-size)/2)/4)*4,y=Math.round((p.y+(p.size-size)/2)/4)*4;
    if(x<sec.start+64||x+size>sec.end-64||y<54||y+size>372)continue;
    const k=x+':'+y+':'+size;if(seen.has(k))continue;seen.add(k);
    if(geometry.some(o=>x<o.x+o.w+4&&x+size>o.x-4&&y<o.y+o.h+4&&y+size>o.y-4))continue;
    result.push({section:w.section,object:{type:'saw',x:x-sec.start,y,w:size,h:size,repair:true},witness:w});
    if(++made>=limit)break;
   }
   if(made>=limit)break;
  }
 }
 // Round-robin across witness groups; shared geometry is deduplicated.
 const groups=new Map();for(const c of result){const k=c.section+':'+(c.witness.policy??c.witness.strategy);if(!groups.has(k))groups.set(k,[]);groups.get(k).push(c)}
 const ordered=[];while(ordered.length<limit&&[...groups.values()].some(g=>g.length)){for(const g of groups.values())if(g.length&&ordered.length<limit)ordered.push(g.shift())}
 return ordered;
}
function repair(ctx,input,raw={}){
 const opt=options(raw),diagnostics=deep.options({...input.deepShortcuts,strict:false});
 let config=clone(input),artifact=authored.certify(ctx,{...config,deepShortcuts:diagnostics});
 config.blueprint.route=artifact.certificate.route;
 config.deepShortcuts=diagnostics;
 let report=artifact.quality.deepShortcutAudit,actions=fair.decode(artifact.certificate.route),trace=fair.trace(ctx,artifact.level,actions);
 if(opt.sections?.some(i=>i>=artifact.level.sections.length))throw Error('Authored repair: section out of range');
 const before=score(report),changes=[];let attempted=0,certifications=0;
 for(let round=0;round<opt.maxRepairs&&score(report)&&!report.incomplete;round++){
  let accepted=false;
  const previousKeys=keys(report);
  const targets=opt.sections?{...report,sections:report.sections.filter(s=>opt.sections.includes(s.section))}:report;
  const added=proposals(ctx,artifact.level,actions,trace,targets,opt.maxCandidates);
  const structural=opt.strategy==='add'?[]:structures.proposals(config,artifact.level,added,opt.maxCandidates);
  const candidates=opt.strategy==='structures'?structural:opt.strategy==='add'?added:structural.flatMap((c,i)=>[c,...(added[i]?[added[i]]:[])]).concat(added.slice(structural.length));
  for(const c of candidates){
   if(attempted>=opt.maxCandidates||certifications>=opt.maxCertifications)break;
   attempted++;
   const next=structures.apply(config,c);
   let compiled;
   try{compiled=authored.compile(ctx,next)}catch(_){continue}
   const l=compiled.level,w=c.witness,whole=actions.slice(),segment=fair.decode(w.route);
   for(let i=0;i<segment.length;i++)whole[w.startTick+i]=segment[i];
   if(fair.run(ctx,l,whole).win||!fair.run(ctx,l,actions).win)continue;
   if(!Array.from({length:artifact.certificate.lag+1},(_,delay)=>fair.run(ctx,l,actions,delay).win).every(Boolean))continue;
   const t=fair.trace(ctx,l,actions);
   if(t.elevatedTicks<trace.elevatedTicks||t.rampContactTicks<trace.rampContactTicks)continue;
   // Cheap certification before the expensive diagnostic scan.
   let cheap;
   try{const basic={...next};delete basic.deepShortcuts;cheap=authored.certify(ctx,basic)}catch(_){continue}
   if(cheap.quality.nearTimingPassRatio<artifact.quality.nearTimingPassRatio||cheap.quality.edgeShiftPassed<artifact.quality.edgeShiftPassed||cheap.quality.shortcutAudit.sectionBypasses>artifact.quality.shortcutAudit.sectionBypasses)continue;
   certifications++;
   let candidate;try{candidate=authored.certify(ctx,next)}catch(_){continue}
   const q=candidate.quality.deepShortcutAudit;
   if(q.incomplete||score(q)>=score(report)||q.periodicFullWins>report.periodicFullWins||q.simplifications>report.simplifications||[...keys(q)].some(k=>!previousKeys.has(k)))continue;
   changes.push({section:c.section,kind:c.kind??'add',...(c.before?{previousObject:c.before}:{}),object:c.object,before:score(report),after:score(q),periodicBefore:report.periodicFullWins,periodicAfter:q.periodicFullWins,simplificationsBefore:report.simplifications,simplificationsAfter:q.simplifications});
   config=next;artifact=candidate;report=q;trace=t;accepted=true;break;
  }
  if(!accepted)break;
 }
 // A failed search is explicitly not a successful strict certification.
 const strictPassed=!report.incomplete&&score(report)===0&&artifact.quality.shortcutAudit.sectionBypasses===0;
 if(strictPassed){config.strictShortcuts=true;config.deepShortcuts={...diagnostics,strict:true};artifact=authored.certify(ctx,config)}
 return {config,artifact,repair:{before,after:score(report),attempted,certifications,accepted:changes.length,changes,targetSections:opt.sections,strictPassed,incomplete:report.incomplete,exhaustive:false}};
}
module.exports={repair,options,proposals};
if(require.main===module){
 const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
 const [input,output]=process.argv.slice(2);
 if(!input||!output||path.resolve(input)===path.resolve(output))throw Error('Usage: node tools/pulse-authored-repair.cjs INPUT.json NEW_OUTPUT.json');
 const ctx=vm.createContext({});ctx.window=ctx;
 for(const n of ['architecture','level-layouts','verified-layouts','campaign'])vm.runInContext(fs.readFileSync(path.join(__dirname,'../pulse-circuit',n+'.js'),'utf8'),ctx);
 const r=repair(ctx,JSON.parse(fs.readFileSync(input,'utf8')));
 fs.writeFileSync(output,JSON.stringify(r.config,null,2)+'\n',{flag:'wx'});
 console.log(JSON.stringify(r.repair,null,2));
}
