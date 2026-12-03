'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const {generate,plan,replay}=require('./generate-pulse-level.cjs');
const ctx=vm.createContext({});ctx.window=ctx;
vm.runInContext(fs.readFileSync(path.join(__dirname,'../pulse-circuit/campaign.js'),'utf8'),ctx);
const cfg={name:'Generator test',seed:123,difficulty:0,bpm:120,maxRhythmMoves:1,sections:[{mode:'cube',tiles:50},{mode:'ship',tiles:50}]};
const a=generate(ctx,cfg),b=generate(ctx,cfg);
assert.equal(JSON.stringify(a),JSON.stringify(b),'deterministic output');
assert.ok(a.level.objects.length>10);
assert.ok(a.quality.referenceReplayPasses>=5);
assert.ok(a.quality.constantInputBypasses.every(x=>!x));
assert.ok(a.quality.sectionDensity.every(x=>x.objects>0));
assert.equal(a.quality.rhythm.sections.length,a.level.sections.length);
assert.ok(a.quality.rhythm.totals.press.count>0);
assert.equal(a.quality.rhythm.audioAnalyzed,false);
assert.equal(a.quality.rhythmOptimization.geometryChanged,false);
assert.ok(a.quality.rhythmOptimization.afterTotalPressErrorMs<=a.quality.rhythmOptimization.beforeTotalPressErrorMs);
assert.ok(a.quality.rhythmOptimization.accepted<=1);
assert.equal(a.quality.rhythmOptimization.disabled,false);
assert.equal(a.quality.rhythmArchitecture.enabled,false);
assert.ok(replay(ctx,a.level,a.certificate.route.flatMap(([h,n])=>Array(n).fill(h))).win);
assert.equal(ctx.PulseCampaign.LEVELS.length,12);
assert.throws(()=>plan(ctx,{sections:[{mode:'unsupported-mode',tiles:50}]}),/Unsupported mode/);
assert.throws(()=>plan(ctx,{sections:[{mode:'cube',tiles:2}]}),/tiles/);
const musical=plan(ctx,{bpm:120,sections:[{mode:'cube',beats:24},{mode:'ship',beats:24,speedTier:1}]}).level;
assert.ok(Math.abs(musical.sections[1].startTime-12)<1e-8);
assert.ok(Math.abs((musical.sections[1].end-musical.sections[1].start)/musical.sections[1].speed-12)<1e-8);
const c=generate(ctx,{...cfg,seed:456,sections:[{mode:'robot',tiles:50},{mode:'wave',tiles:50},{mode:'ufo',tiles:50}]});
assert.ok(c.quality.referenceReplayPasses>=5);
assert.notEqual(JSON.stringify(a.level.objects),JSON.stringify(c.level.objects));
console.log('General generator: supported modes, deterministic seed, replay, nontrivial routes, beat timing and validation passed.');

const catalog=require('./pulse-ground-catalog.cjs'),rebuild=require('./rebuild-pulse-campaign.cjs');
assert.equal(catalog.motifs.length,42);
assert.equal(new Set(catalog.motifs.map(m=>m.id)).size,42);
let certifications=0;
for(const motif of catalog.motifs.filter(m=>m.id>=22&&!m.special))for(const mode of motif.modes){
 const speed=267.904,level={name:motif.name,rev:2,speed,sections:[{start:0,end:960,mode,speed,theme:0}],portals:[{x:0,mode,speed,reset:true}],checkpoints:[0],objects:[],gaps:[],end:1152};
 const result=rebuild(ctx,()=>{},{entries:[{level,difficulty:motif.minDifficulty,variant:0,motifIds:[motif.id],lag:8}]});
 assert.equal(result.report[0].motifs[0],motif.id);
 assert.equal(result.report[0].groundPhrases[0].family,motif.family);
 assert.equal(result.report[0].delayTests,9);
 certifications++;
}
assert.equal(certifications,35);
assert.ok(!catalog.candidates({mode:'robot',difficulty:11,used:[],random:()=>0}).includes(24));
assert.ok(!catalog.candidates({mode:'cube',difficulty:0,used:[],random:()=>0}).includes(32));
const variety=generate(ctx,{name:'Ground variety',seed:208,difficulty:2,bpm:130,sections:[{mode:'cube',tiles:72},{mode:'robot',tiles:72}]});
assert.ok(variety.quality.distinctGroundFamilies>=3);
assert.ok(variety.quality.groundPhrases.some(p=>p.id>=22));
console.log('Ground library: 35 mode/motif certifications and 315 complete fixture replays passed.');

const flight=require('./pulse-flight-catalog.cjs');
assert.equal(flight.phrases.length,20);
assert.equal(new Set(flight.phrases.map(p=>p.id)).size,20);
assert.equal(catalog.motifs.length+flight.phrases.length,62);
for(const phrase of flight.phrases.filter(p=>p.mode!=='swing')){
 const speed=267.904,level={name:phrase.name,rev:2,speed,sections:[{start:0,end:1920,mode:phrase.mode,speed,theme:0}],portals:[{x:0,mode:phrase.mode,speed,reset:true}],checkpoints:[0],objects:[],gaps:[],end:2112};
 const result=rebuild(ctx,()=>{},{entries:[{level,difficulty:phrase.minDifficulty,variant:0,flightId:phrase.id,lag:8}]});
 const cert=result.data[0],report=result.report[0],built={...level,objects:cert.objects,gaps:cert.gaps};
 const actions=cert.route.flatMap(([h,n])=>Array(n).fill(h));
 assert.equal(report.delayTests,9);
 assert.equal(report.flightPhrases[0].id,phrase.id);
 assert.ok(report.flightPhrases[0].verticalRange>=120);
 assert.ok(report.flightPhrases[0].objects>=6);
 for(const h of [0,1])assert.ok(!replay(ctx,built,Array(actions.length).fill(h)).win,phrase.id+' constant-input bypass');
 if(phrase.geometry==='rotors')assert.ok(built.objects.some(o=>o.type==='saw'));
 if(phrase.geometry==='islands')assert.ok(built.objects.some(o=>o.side==='island'));
}
assert.throws(()=>plan(ctx,{sections:[{mode:'ship',tiles:60,flightPhrase:'wave-long'}]}),/flight phrase/);
const air=generate(ctx,{name:'Flight diversity',seed:99,difficulty:2,bpm:140,sections:[{mode:'ship',tiles:60,flightPhrase:'ship-rotors'},{mode:'wave',tiles:60,flightPhrase:'wave-island'},{mode:'ufo',tiles:60,flightPhrase:'ufo-fall'},{mode:'ship',tiles:60,flightPhrase:'ship-rise'}]});
assert.equal(air.quality.distinctFlightPhrases,4);
assert.equal(air.quality.distinctFlightFamilies,4);
assert.ok(air.quality.referenceReplayPasses>=5);
console.log('Flight library: 16 individually certified phrases, 144 fixture replays and a four-phrase mixed level passed.');

const art=require('./pulse-art-direction.cjs');
vm.runInContext(fs.readFileSync(path.join(__dirname,'../pulse-circuit/game.js'),'utf8'),ctx);
assert.equal(art.themes.length,12);
assert.equal(new Set(art.themes.map(t=>t.pattern)).size,12);
assert.throws(()=>generate(ctx,{...cfg,artTheme:'unknown'}),/Unknown art theme/);
const stripVisual=o=>{const {visual,...rest}=o;return rest};
const actions=a.certificate.route.flatMap(([h,n])=>Array(n).fill(h));
for(const theme of art.themes){
 const level=art.decorate({...a.level,objects:a.certificate.objects},theme.id,a.candidateSeed);
 assert.equal(JSON.stringify(level.objects.map(stripVisual)),JSON.stringify(a.certificate.objects));
 assert.equal(JSON.stringify(level),JSON.stringify(art.decorate({...a.level,objects:a.certificate.objects},theme.id,a.candidateSeed)));
 const mock=new Proxy({createLinearGradient:()=>({addColorStop(){}})},{get(t,k){return k in t?t[k]:(...args)=>assert.ok(args.every(v=>typeof v!=='number'||Number.isFinite(v)))},set(t,k,v){t[k]=v;return true}});
 ctx.PulseCircuit.VISUAL.generatedBackdrop(mock,level.visual,300,800,480,372);
 for(const o of level.objects.filter(o=>o.visual))assert.ok(ctx.PulseCircuit.VISUAL.generatedBlock(mock,o,o.x,o.y,level.visual.palette));
 for(let d=0;d<=a.certificate.lag;d++)assert.ok(replay(ctx,level,actions,d).win);
}
console.log('Art direction: 12 themes, render smoke tests, invariant geometry and 108 replay checks passed.');

const polygonHit=ctx.PulseCampaign.polygonHit,triangle={x:0,y:0,w:100,h:100,vertices:[[0,0],[100,0],[0,100]]};
assert.ok(!polygonHit(triangle,75,90,75,90),'empty corner');
assert.ok(polygonHit(triangle,10,20,10,20),'inside');
assert.ok(!polygonHit(triangle,50,60,50,60),'touching only');
assert.ok(polygonHit(triangle,110,120,10,20,130,0),'swept crossing');
let diagonalRuns=0;
for(const phrase of flight.phrases.filter(p=>p.mode==='wave'))for(const [tier,speed] of [267.904,332.352,413.248,499.2].entries()){
 const difficulty=Math.max(phrase.minDifficulty,tier*3),lag=difficulty<3?8:difficulty<8?6:4,level={name:phrase.name,rev:2,speed,sections:[{start:0,end:1920,mode:'wave',speed,theme:0}],portals:[{x:0,mode:'wave',speed,reset:true}],checkpoints:[0],objects:[],gaps:[],end:2112};
 const result=rebuild(ctx,()=>{},{entries:[{level,difficulty,variant:0,flightId:phrase.id,lag}]});
 const cert=result.data[0],q=result.report[0].flightPhrases[0],l={...level,objects:cert.objects,gaps:cert.gaps},route=cert.route.flatMap(([h,n])=>Array(n).fill(h));
 assert.ok(q.slopedWalls>0);
 for(const h of [0,1])assert.ok(!replay(ctx,l,Array(route.length).fill(h)).win);
 const mock=new Proxy({createLinearGradient:()=>({addColorStop(){}})},{get(t,k){return k in t?t[k]:(...args)=>assert.ok(args.every(v=>typeof v!=='number'||Number.isFinite(v)))},set(t,k,v){t[k]=v;return true}});
 for(const o of l.objects.filter(o=>o.vertices)){assert.ok(o.vertices.every(([x,y])=>x>=0&&x<=o.w&&y>=0&&y<=o.h));ctx.PulseCircuit.VISUAL.polygonObstacle(mock,o,o.x,o.y,art.themes[0].palette)}
 diagonalRuns+=result.report[0].delayTests;
}
assert.equal(diagonalRuns,140);
assert.ok(air.quality.flightPhrases.some(p=>p.slopedWalls>0));
console.log('Diagonal geometry: 20 mode/speed fixtures and 140 full replays passed.');

const makeRamp=(x,w,left,right)=>{const y=Math.min(left,right),h=372-y;return {type:'ramp',x,y,w,h,riseLeft:left-y,riseRight:right-y,vertices:[[0,left-y],[w,right-y],[w,h],[0,h]]}};
for(const mode of ['cube','robot'])for(const speed of [267.904,332.352,413.248,499.2]){
 const l={rev:2,speed,objects:[makeRamp(96,128,372,308),{type:'block',x:224,y:308,w:128,h:64},makeRamp(352,128,308,372)],gaps:[],portals:[{x:0,mode,speed,reset:true}],sections:[{start:0,end:640,mode,speed}],end:640},p=ctx.PulseCampaign.fresh(l);let contact=0;
 for(let i=0;i<2000&&!p.dead&&!p.win;i++){ctx.PulseCampaign.step(p,false,1/240);if(p.rampSupport)contact++}
 assert.ok(p.win&&p.on&&Math.abs(p.y-340)<.01&&contact>=50);
}
console.log('Ramp traversal: eight mode/speed combinations passed.');

const fairness=require('./pulse-fairness.cjs');
for(const result of [a,c,variety,air]){
 const q=result.quality,cert=result.certificate,route=fairness.decode(cert.route);
 assert.ok(q.timingOptimization.afterPassed>=q.timingOptimization.beforePassed);
 assert.ok(q.nearTimingPassRatio>=q.minimumTimingPassRatio);
 assert.equal(q.shortcutAudit.tests,result.level.sections.length*7);
 assert.equal(q.shortcutAudit.exhaustive,false);
 assert.equal(q.timingAudit.sections.length,result.level.sections.length);
 for(let d=0;d<=cert.lag;d++)assert.ok(replay(ctx,result.level,route,d).win);
 const t=fairness.trace(ctx,result.level,route);
 assert.equal(JSON.stringify(t.practiceStarts),JSON.stringify(cert.practiceStarts));
 assert.equal(JSON.stringify(t.practiceGuide),JSON.stringify(cert.practiceGuide));
}
assert.throws(()=>generate(ctx,{...cfg,minTimingPass:1.1}),/minTimingPass/);
assert.equal(fairness.shifted([0,0,1,0,0],2,2),null);
assert.equal(JSON.stringify(fairness.shifted([0,0,0,1,1,1,1],3,-2)),JSON.stringify([0,1,1,1,1,1,1]));
console.log('Fairness: bounded timing optimization, section probes, shortcut trials and regenerated practice metadata passed.');

const repairModule=require('./pulse-shortcut-repair.cjs');
for(const result of [a,c,variety,air]){
 assert.equal(result.quality.shortcutRepair.after,0);
 assert.equal(result.quality.shortcutAudit.sectionBypasses,0);
 assert.equal(JSON.stringify(result.level.objects.map(stripVisual)),JSON.stringify(result.certificate.objects));
}
assert.ok(c.quality.shortcutRepair.before>0&&c.quality.shortcutRepair.accepted>0);
assert.ok(c.level.objects.some(o=>o.repair));
const diagnostic=generate(ctx,{...cfg,seed:456,sections:[{mode:'robot',tiles:50},{mode:'wave',tiles:50},{mode:'ufo',tiles:50}],maxShortcutRepairs:0,strictShortcuts:false,attempts:1});
assert.ok(diagnostic.quality.shortcutRepair.after>0);
assert.throws(()=>generate(ctx,{...cfg,seed:456,sections:[{mode:'robot',tiles:50},{mode:'wave',tiles:50},{mode:'ufo',tiles:50}],maxShortcutRepairs:0,attempts:1}),/Shortcut quality gate/);
console.log('Shortcut repair: local correction, strict rejection, diagnostic mode and collision metadata passed.');

const alternative=require('./pulse-alternative-search.cjs');
for(const result of [a,c,variety,air]){
 const scan=result.quality.alternativeSearch;
 assert.equal(scan.exhaustive,false);
 assert.equal(scan.sections.length,result.level.sections.length);
 for(const sec of scan.sections)for(const w of sec.witnesses){
  const route=fairness.decode(result.certificate.route);
  route.splice(w.startTick,w.endTick-w.startTick,...fairness.decode(w.route));
  assert.ok(replay(ctx,result.level,route).win);
  assert.ok(w.farFraction>=.2);
 }
}
const simple={rev:2,speed:267.904,objects:[],gaps:[],portals:[{x:0,mode:'cube',speed:267.904,reset:true}],sections:[{start:0,end:960,mode:'cube',speed:267.904}],checkpoints:[0],end:1152};
const simpleInputs=Array.from({length:1100},(_,i)=>i%80<35?1:0),simpleTrace=fairness.trace(ctx,simple,simpleInputs);
assert.ok(simpleTrace.win);
const simpleScan=alternative.scan(ctx,simple,simpleInputs,simpleTrace);
assert.ok(simpleScan.simplifications>0);
assert.ok(alternative.scan(ctx,simple,simpleInputs,simpleTrace,{budget:1}).sections.every(s=>s.status==='budget-exhausted'));
assert.throws(()=>generate(ctx,{...cfg,searchWidth:0}),/searchWidth/);
console.log('Alternative search: full replay witnesses, known simplification, bounded budget and configuration validated.');

const complex=require('./pulse-complex-repair.cjs');
for(const result of [a,c,variety,air]){
 const q=result.quality,r=q.complexRepair;
 assert.ok(r.after<=r.before);
 assert.equal(r.after,q.alternativeSearch.simplifications);
 assert.equal(q.shortcutAudit.sectionBypasses,0);
 assert.equal(r.accepted,r.changes.length);
 for(const change of r.changes)assert.ok(change.before>change.after&&change.blockedKnownWitnesses>0);
 assert.ok(r.accepted<=1);
}
assert.throws(()=>generate(ctx,{...cfg,maxComplexRepairs:4}),/maxComplexRepairs/);
console.log('Complex repair: conservative correction, preserved reference, timing, rescan and bounded rollback validated.');

const interaction=require('./pulse-interaction-audit.cjs');
for(const result of [a,c,variety,air]){
 const audit=result.quality.interactionAudit,route=fairness.decode(result.certificate.route);
 assert.equal(audit.necessityProven,false);
 assert.equal(audit.items.length,result.level.objects.filter(o=>o.type==='orb'||o.type==='pad').length);
 for(const i of audit.items){
  if(!i.witness)continue;
  const w=i.witness,muted=interaction.disabled(result.level,i.index),copy=route.slice();
  assert.equal(muted.objects.length,result.level.objects.length);
  if(w.kind==='alternative')copy.splice(w.startTick,w.endTick-w.startTick,...fairness.decode(w.route));
  assert.ok(replay(ctx,muted,copy,w.delay??0).win);
 }
}
const padLevel={rev:2,speed:267.904,objects:[{type:'pad',x:64,y:364,w:32,h:8}],gaps:[],portals:[{x:0,mode:'cube',speed:267.904,reset:true}],sections:[{start:0,end:640,mode:'cube',speed:267.904}],checkpoints:[0],end:800};
const padCert={route:[[0,800]],lag:0};
const optionalPad=interaction.scan(ctx,padLevel,padCert);
assert.equal(optionalPad.confirmedOptional,1);
assert.ok(optionalPad.items[0].usedDelays.length);
assert.equal(interaction.scan(ctx,{...padLevel,gaps:[{x:105,w:95}]},padCert,{maxSearches:0}).referenceDependent,1);
assert.throws(()=>generate(ctx,{...cfg,interactionSearches:17}),/interactionSearches/);
console.log('Interaction audit: suppression, actual activation, verified optional witness and reference dependence passed.');

const cleanup=require('./pulse-interaction-cleanup.cjs');
const cleanupCfg={name:'Interaction variety',seed:208,difficulty:2,bpm:130,sections:[{mode:'cube',tiles:72},{mode:'robot',tiles:72}],searchAlternatives:false,interactionSearches:0,maxTimingRepairs:0};
const unclean=generate(ctx,{...cleanupCfg,maxUnusedInteractions:0}),cleaned=generate(ctx,cleanupCfg);
assert.equal(cleaned.quality.interactionCleanup.removed,1);
assert.equal(cleaned.quality.interactionAudit.referenceDependent,1);
assert.equal(cleaned.quality.interactionAudit.items.length,1);
assert.equal(unclean.level.objects.length-cleaned.level.objects.length,1);
const cleanRoute=fairness.decode(cleaned.certificate.route),beforeTrace=fairness.trace(ctx,unclean.level,cleanRoute),afterTrace=fairness.trace(ctx,cleaned.level,cleanRoute);
assert.equal(JSON.stringify(beforeTrace.states.map(p=>[p.x,p.y,p.vy])),JSON.stringify(afterTrace.states.map(p=>[p.x,p.y,p.vy])));
assert.equal(JSON.stringify(afterTrace.practiceStarts),JSON.stringify(cleaned.certificate.practiceStarts));
assert.equal(JSON.stringify(cleaned.level.objects.map(stripVisual)),JSON.stringify(cleaned.certificate.objects));
for(let d=0;d<=cleaned.certificate.lag;d++)assert.ok(replay(ctx,cleaned.level,cleanRoute,d).win);
assert.throws(()=>generate(ctx,{...cfg,maxUnusedInteractions:33}),/maxUnusedInteractions/);
console.log('Interaction cleanup: redundant orb removed, required reference retained, identical trajectory and checkpoint reindexing passed.');

const orbPlacement=require('./pulse-orb-placement.cjs');
const beforePlacement=generate(ctx,{...cleanupCfg,maxOrbMoves:0}),afterPlacement=generate(ctx,cleanupCfg);
assert.ok(afterPlacement.quality.orbPlacement.moved>0);
for(const c of afterPlacement.quality.orbPlacement.changes)assert.ok(c.afterClearance>=c.beforeClearance+1.99);
const placementRoute=fairness.decode(afterPlacement.certificate.route);
assert.equal(JSON.stringify(fairness.trace(ctx,beforePlacement.level,placementRoute).states.map(p=>[p.x,p.y,p.vy])),JSON.stringify(fairness.trace(ctx,afterPlacement.level,placementRoute).states.map(p=>[p.x,p.y,p.vy])));
for(let d=0;d<=afterPlacement.certificate.lag;d++)assert.ok(replay(ctx,afterPlacement.level,placementRoute,d).win);
assert.equal(afterPlacement.quality.interactionAudit.referenceDependent,beforePlacement.quality.interactionAudit.referenceDependent);
assert.throws(()=>generate(ctx,{...cfg,maxOrbMoves:17}),/maxOrbMoves/);
console.log('Orb positioning: measured activation clearance improved while certified route remains identical.');

const timingWindows=require('./pulse-timing-windows.cjs');
for(const result of [a,c,variety,air]){
 const actions=fairness.decode(result.certificate.route),t=fairness.trace(ctx,result.level,actions),q=result.quality.timingWindows;
 assert.equal(q.edges,timingWindows.edgesFor(result.level,actions,t).length);
 assert.ok(q.simulatedTicks<=q.budget);
 assert.equal(q.globalTimingProven,false);
 for(const w of q.windows){
  assert.equal(w.offsets[q.radiusTicks],'pass');
  assert.equal(w.spanTicks,w.earlyTicks+w.lateTicks);
  for(let d=-w.earlyTicks;d<=w.lateTicks;d++)assert.equal(w.offsets[d+q.radiusTicks],'pass');
 }
 for(const w of q.windows.slice(0,3))for(let d=-q.radiusTicks;d<=q.radiusTicks;d++){
  const state=w.offsets[d+q.radiusTicks];if(state!=='pass'&&state!=='fail')continue;
  const copy=timingWindows.shifted(actions,w.tick,d,+t.states[0].held);
  assert.ok(copy);
  assert.equal(replay(ctx,result.level,copy).win,state==='pass');
 }
}
assert.equal(JSON.stringify(timingWindows.shifted([1,1,1,0,0],0,1,0)),JSON.stringify([0,1,1,0,0]));
assert.equal(timingWindows.shifted([0,0,1,0,0],2,1,0),null);
const budgetTrace=fairness.trace(ctx,cleaned.level,fairness.decode(cleaned.certificate.route));
const budgetWindows=timingWindows.scan(ctx,cleaned.level,fairness.decode(cleaned.certificate.route),budgetTrace,{radius:2,budget:0});
assert.equal(budgetWindows.replays,0);
assert.ok(budgetWindows.unmeasured>0);
assert.throws(()=>generate(ctx,{...cfg,timingWindowRadius:17}),/timingWindowRadius/);
console.log('Timing windows: per-edge coverage, exact contiguous intervals, independent replay and budget enforcement passed.');

const timingRepair=require('./pulse-timing-repair.cjs');
for(const result of [a,c,variety,air]){
 const repair=result.quality.timingRepair;
 assert.ok(repair.accepted<=1);
 for(const change of repair.changes)assert.ok(change.afterTicks>change.beforeTicks);
 assert.equal(result.quality.shortcutAudit.sectionBypasses,0);
}
assert.equal(timingRepair.variants({type:'ramp',vertices:[[0,0],[32,0],[32,32]],x:0,y:0,w:32,h:32}).length,0);
assert.throws(()=>generate(ctx,{...cfg,maxTimingRepairs:4}),/maxTimingRepairs/);
console.log('Timing repair: bounded geometry candidates and conservative acceptance gates checked.');

const centerCfg={name:'Centering',seed:208,difficulty:2,bpm:130,sections:[{mode:'cube',tiles:72},{mode:'robot',tiles:72}],searchAlternatives:false,interactionSearches:0,maxTimingRepairs:0};
const centerBase=generate(ctx,centerCfg),centered=generate(ctx,{...centerCfg,maxCenterMoves:1});
assert.ok(centered.quality.timingCentering.accepted>0);
assert.equal(JSON.stringify(centerBase.level.objects),JSON.stringify(centered.level.objects));
for(const c of centered.quality.timingCentering.changes)assert.ok(c.after.symmetric>c.before.symmetric);
const centerRoute=fairness.decode(centered.certificate.route),centerTrace=fairness.trace(ctx,centered.level,centerRoute);
assert.equal(JSON.stringify(centerTrace.practiceStarts),JSON.stringify(centered.certificate.practiceStarts));
for(let d=0;d<=centered.certificate.lag;d++)assert.ok(replay(ctx,centered.level,centerRoute,d).win);
assert.equal(centered.quality.shortcutAudit.sectionBypasses,0);
assert.throws(()=>generate(ctx,{...cfg,maxCenterMoves:4}),/maxCenterMoves/);
console.log('Timing centering: real fixture improves symmetric timing margin without geometry changes.');

const demand=require('./pulse-difficulty-profile.cjs');
assert.equal(demand.peak([0,119,120,239,240],120),2);
assert.equal(demand.coverage([[0,40],[20,60],[80,120]],0,100),.8);
const unknownDemand=demand.timing([{earlyTicks:0,lateTicks:0,leftBound:'unmeasured',rightBound:'unmeasured',complete:false,offsets:['unmeasured','unmeasured','pass','unmeasured','unmeasured']}],2);
assert.equal(unknownDemand.nearFailureRate,null);
assert.equal(unknownDemand.nearCoverage,0);
assert.equal(unknownDemand.tightCollisionEdges,0);
for(const result of [a,c,variety,air]){
 const profile=result.quality.difficultyProfile;
 assert.equal(profile.sections.length,result.level.sections.length);
 assert.equal(profile.humanDifficultyCalibrated,false);
 assert.equal(profile.automaticDifficultyScore,null);
 for(const sec of profile.sections){
  const source=result.quality.timingWindows.windows.filter(w=>w.section===sec.section&&w.x<result.level.sections[sec.section].end+.01);
  assert.equal(sec.input.presses,source.filter(w=>w.kind==='press').length);
  assert.equal(sec.input.transitions,source.length);
  assert.ok(sec.architecture.hazardHorizontalCoverage>=0&&sec.architecture.hazardHorizontalCoverage<=1);
 }
 for(const change of profile.transitions)if(!change.sameMode)assert.equal(change.timingFailureRateChange,null);
}
console.log('Difficulty profile: measured input density, coverage-aware timing, geometry union and honest cross-mode comparisons passed.');

const arcCfg={name:'Arc test',difficulty:8,progression:'arc',bpm:120,sections:[{mode:'cube',tiles:50},{mode:'ship',tiles:50},{mode:'wave',tiles:50},{mode:'ufo',tiles:50},{mode:'robot',tiles:50}]};
const arcPlan=plan(ctx,arcCfg);
assert.equal(JSON.stringify(arcPlan.level.sections.map(s=>s.designDifficulty)),JSON.stringify([5,6,8,7,8]));
assert.equal(plan(ctx,{difficulty:8,sections:arcCfg.sections}).progression,'flat');
assert.ok(plan(ctx,{difficulty:8}).level.sections[0].designDifficulty===5);
assert.throws(()=>plan(ctx,{difficulty:2,sections:[{mode:'ship',tiles:50,difficulty:0,flightPhrase:'ship-arches'}]}),/higher section difficulty/);
assert.throws(()=>plan(ctx,{difficulty:2,sections:[{mode:'cube',tiles:50,difficulty:3}]}),/section difficulty/);
assert.throws(()=>plan(ctx,{progression:'unknown'}),/progression/);
let arcSeed=123;
const arcRandom=()=>((arcSeed=(Math.imul(arcSeed,1664525)+1013904223)>>>0)/4294967296);
const arcBuilt=rebuild(ctx,()=>{},{entries:[{level:arcPlan.level,difficulty:8,variant:3,random:arcRandom}]});
const arcCert=arcBuilt.data[0],arcLevel={...arcPlan.level,objects:arcCert.objects,gaps:arcCert.gaps};
const arcActions=fairness.decode(arcCert.route);
for(let delay=0;delay<=arcCert.lag;delay++)assert.ok(replay(ctx,arcLevel,arcActions,delay).win);
for(const p of arcBuilt.report[0].groundPhrases)assert.ok(catalog.byId(p.id).minDifficulty<=arcLevel.sections[p.section].designDifficulty);
for(const p of arcBuilt.report[0].flightPhrases)assert.ok(flight.phrases.find(f=>f.id===p.id).minDifficulty<=arcLevel.sections[p.section].designDifficulty);
console.log('Section progression: local design difficulty, mode eligibility, legacy flat plans and full arc replays passed.');

const progressionPolicy=require('./pulse-progression-policy.cjs');
const adaptiveCfg={name:'Adaptive test',seed:208,difficulty:2,bpm:130,sections:[{mode:'cube',tiles:72},{mode:'robot',tiles:72}],progression:'flat',searchAlternatives:false,interactionSearches:0,maxTimingRepairs:0,maxCenterMoves:0,timingWindowRadius:2,attempts:2,maxProgressionAdjustments:1};
const adaptive=generate(ctx,adaptiveCfg);
assert.equal(adaptive.quality.progression.acceptedAdjustments,1);
const adjustment=adaptive.quality.progression.adjustments[0];
assert.equal(adjustment.section,1);
assert.equal(adjustment.from,2);
assert.equal(adjustment.to,1);
assert.ok(adjustment.after.excess<adjustment.before.excess);
assert.equal(adaptive.level.sections[0].designDifficulty,2);
assert.equal(adaptive.level.sections[1].designDifficulty,1);
const adaptiveActions=fairness.decode(adaptive.certificate.route);
for(let delay=0;delay<=adaptive.certificate.lag;delay++)assert.ok(replay(ctx,adaptive.level,adaptiveActions,delay).win);
const policyFixture={sections:[{mode:'cube',designDifficulty:2,timing:{nearProbes:{pass:16,fail:4,unmeasured:0},nearRadiusTicks:2,edges:10,tightCollisionEdges:2}},{mode:'robot',designDifficulty:2,timing:{nearProbes:{pass:0,fail:0,unmeasured:20},nearRadiusTicks:2,edges:10,tightCollisionEdges:0}}],transitions:[]};
const initialPolicy=progressionPolicy.assess(policyFixture,[2,2]);
assert.equal(initialPolicy.issueCount,2);
assert.equal(initialPolicy.unknownSections[0],1);
const policyLevel={sections:[{mode:'cube',designDifficulty:2},{mode:'robot',designDifficulty:2}]};
assert.equal(progressionPolicy.propose(policyLevel,initialPolicy).to,1);
assert.equal(progressionPolicy.propose(policyLevel,initialPolicy,[{difficulty:2}]),null);
const unknownPolicy=progressionPolicy.assess({...policyFixture,sections:policyFixture.sections.map(s=>({...s,timing:{...s.timing,nearProbes:{pass:0,fail:0,unmeasured:20},tightCollisionEdges:0}}))},[2,2]);
assert.equal(progressionPolicy.better(initialPolicy,unknownPolicy),false);
assert.throws(()=>generate(ctx,{...cfg,maxProgressionAdjustments:4}),/maxProgressionAdjustments/);
console.log('Adaptive progression: measured overload, bounded recertified regeneration, explicit locks and missing-evidence protection passed.');

const challengePolicy=require('./pulse-challenge-policy.cjs');
const challengeFixture={sections:[{mode:'ship',designDifficulty:2,seconds:6,input:{pressesPerSecond:.5},architecture:{verticalRangePx:70,hazardHorizontalCoverage:.6},timing:{nearProbes:{pass:40,fail:0,unmeasured:0},nearRadiusTicks:2,edges:10,tightCollisionEdges:0}}],transitions:[]};
const challengeInitial=challengePolicy.assess(challengeFixture,[2]);
const challengeImproved=challengePolicy.assess({...challengeFixture,sections:[{...challengeFixture.sections[0],designDifficulty:3,input:{pressesPerSecond:1},architecture:{verticalRangePx:130,hazardHorizontalCoverage:.6}}]},[2]);
assert.equal(challengeInitial.count,1);
assert.equal(challengeImproved.count,0);
assert.ok(challengePolicy.better(challengeInitial,challengeImproved,0));
assert.equal(challengePolicy.propose({sections:[{mode:'ship',designDifficulty:2}]},challengeInitial,6).to,3);
assert.equal(challengePolicy.propose({sections:[{mode:'ship',designDifficulty:2}]},challengeInitial,6,[{difficulty:2}]),null);
const unknownChallenge=challengePolicy.assess({...challengeFixture,sections:[{...challengeFixture.sections[0],timing:{...challengeFixture.sections[0].timing,nearProbes:{pass:0,fail:0,unmeasured:40}}}]},[2]);
assert.equal(challengePolicy.better(challengeInitial,unknownChallenge,0),false);
assert.throws(()=>generate(ctx,{...cfg,raiseChallenge:'yes'}),/raiseChallenge/);
console.log('Challenge policy: mode-specific targets, multiple indicators, bounded increase, locks and missing evidence protection passed.');

for(let tier=0;tier<4;tier++){
 const ballPlan=plan(ctx,{difficulty:tier*3,sections:[{mode:'ball',tiles:60,speedTier:tier}]});
 const ballBuilt=rebuild(ctx,()=>{},{entries:[{level:ballPlan.level,difficulty:tier*3,variant:0,random:()=>.1}]});
 const cert=ballBuilt.data[0],l={...ballPlan.level,objects:cert.objects,gaps:cert.gaps},actions=fairness.decode(cert.route);
 assert.ok(l.objects.every(o=>o.ballGate));assert.ok(l.objects.some(o=>o.side==='top')&&l.objects.some(o=>o.side==='bottom'));
 for(let delay=0;delay<=cert.lag;delay++)assert.ok(replay(ctx,l,actions,delay).win);
 for(const h of [0,1])assert.ok(!replay(ctx,l,Array(actions.length).fill(h)).win);
}
console.log('Ball authoring: alternating gravity gates at four speeds, certified delayed replays.');

const ballIntegration={name:'Ball integration',difficulty:0,bpm:120,searchAlternatives:false,interactionSearches:0,maxTimingRepairs:0,maxCenterMoves:0,timingWindowRadius:2,attempts:2};
for(const sections of [[{mode:'ball',tiles:60}],[{mode:'cube',tiles:50},{mode:'ball',tiles:60},{mode:'robot',tiles:50}]]){
 const result=generate(ctx,{...ballIntegration,sections});
 assert.ok(result.level.objects.some(o=>o.ballGate));
 assert.equal(result.quality.shortcutAudit.sectionBypasses,0);
 assert.equal(result.quality.referenceReplayPasses,9);
 assert.ok(result.quality.difficultyProfile.sections.some(s=>s.mode==='ball'));
}
console.log('Full Ball generator and mixed-mode integration passed.');

for(let tier=0;tier<4;tier++){
 const spiderPlan=plan(ctx,{difficulty:tier*3,sections:[{mode:'spider',tiles:60,speedTier:tier}]});
 const spiderBuilt=rebuild(ctx,()=>{},{entries:[{level:spiderPlan.level,difficulty:tier*3,variant:0,random:()=>.1}]});
 const cert=spiderBuilt.data[0],l={...spiderPlan.level,objects:cert.objects,gaps:cert.gaps},actions=fairness.decode(cert.route);
 assert.ok(l.objects.every(o=>o.spiderGate));
 assert.ok(new Set(l.objects.map(o=>o.type)).size>=2);
 for(let delay=0;delay<=cert.lag;delay++)assert.ok(replay(ctx,l,actions,delay).win);
 for(const h of [0,1])assert.ok(!replay(ctx,l,Array(actions.length).fill(h)).win);
}
console.log('Spider authoring: certified alternating gates at four speeds.');

const spiderIntegration={name:'Spider integration',difficulty:0,bpm:120,searchAlternatives:false,interactionSearches:0,maxTimingRepairs:0,maxCenterMoves:0,timingWindowRadius:2,attempts:2};
for(const sections of [[{mode:'spider',tiles:60}],[{mode:'cube',tiles:50},{mode:'spider',tiles:60},{mode:'ball',tiles:60},{mode:'robot',tiles:50}]]){
 const result=generate(ctx,{...spiderIntegration,sections});
 assert.ok(result.level.objects.some(o=>o.spiderGate));
 assert.equal(result.quality.shortcutAudit.sectionBypasses,0);
 assert.equal(result.quality.referenceReplayPasses,9);
 assert.ok(result.quality.difficultyProfile.sections.some(s=>s.mode==='spider'));
}
console.log('Full Spider generator and mixed-mode integration passed.');

for(const phrase of flight.phrases.filter(p=>p.mode==='swing'))for(let tier=0;tier<4;tier++){
 const difficulty=Math.max(phrase.minDifficulty,tier*3),p=plan(ctx,{difficulty,sections:[{mode:'swing',tiles:60,speedTier:tier,flightPhrase:phrase.id}]});
 const built=rebuild(ctx,()=>{},{entries:[{level:p.level,difficulty,variant:0,random:()=>.1}]});
 const cert=built.data[0],l={...p.level,objects:cert.objects,gaps:cert.gaps},actions=fairness.decode(cert.route);
 assert.ok(l.objects.every(o=>o.flightPhrase===phrase.id));
 for(let delay=0;delay<=cert.lag;delay++)assert.ok(replay(ctx,l,actions,delay).win);
 for(const h of [0,1])assert.ok(!replay(ctx,l,Array(actions.length).fill(h)).win);
}
console.log('Swing authoring: four flight templates at four speeds, all delayed replays.');

const swingIntegration={name:'Swing integration',difficulty:0,bpm:120,searchAlternatives:false,interactionSearches:0,maxTimingRepairs:0,maxCenterMoves:0,timingWindowRadius:2,attempts:2};
for(const sections of [[{mode:'swing',tiles:60}],[{mode:'cube',tiles:50},{mode:'swing',tiles:60},{mode:'robot',tiles:50}]]){
 const result=generate(ctx,{...swingIntegration,sections});
 assert.ok(result.quality.flightPhrases.some(p=>p.mode==='swing'));
 assert.equal(result.quality.shortcutAudit.sectionBypasses,0);
 assert.equal(result.quality.referenceReplayPasses,9);
 assert.ok(result.quality.nearTimingPassRatio>=.7);
 assert.ok(result.quality.difficultyProfile.sections.some(s=>s.mode==='swing'));
}
console.log('Full Swing generator and mixed-mode integration passed.');

for(let tier=0;tier<4;tier++)for(let variant=0;variant<2;variant++){
 const difficulty=tier*3,p=plan(ctx,{difficulty,sections:[{mode:'dual',tiles:60,speedTier:tier}]});
 const built=rebuild(ctx,()=>{},{entries:[{level:p.level,difficulty,variant,random:()=>.1}]});
 const cert=built.data[0],l={...p.level,objects:cert.objects,gaps:cert.gaps},actions=fairness.decode(cert.route);
 assert.ok(l.objects.some(o=>o.dualGate&&o.side==='island'));
 for(let delay=0;delay<=cert.lag;delay++)assert.ok(replay(ctx,l,actions,delay).win);
 for(const h of [0,1])assert.ok(!replay(ctx,l,Array(actions.length).fill(h)).win);
}
console.log('Dual Ship: two paired-lane profiles at four speeds, all delayed replays.');

const dualIntegration={name:'Dual integration',difficulty:0,bpm:120,searchAlternatives:false,interactionSearches:0,maxTimingRepairs:0,maxCenterMoves:0,timingWindowRadius:2,attempts:3};
for(const sections of [[{mode:'dual',tiles:60}],[{mode:'cube',tiles:50},{mode:'dual',tiles:60},{mode:'robot',tiles:50}]]){
 const result=generate(ctx,{...dualIntegration,sections});
 const actions=fairness.decode(result.certificate.route);
 assert.ok(result.quality.flightPhrases.some(p=>p.mode==='dual'));
 assert.equal(result.quality.shortcutAudit.sectionBypasses,0);
 assert.equal(result.quality.referenceReplayPasses,9);
 assert.ok(result.quality.nearTimingPassRatio>=.7);
 for(const [x,cp] of Object.entries(result.certificate.practiceStarts)){
  const p=ctx.PulseCampaign.fresh(result.level,Number(x));
  if(p.mode==='dual')assert.ok(p.dual);
  assert.ok(fairness.run(ctx,result.level,actions,0,p,cp.tick).win);
 }
 if(sections.length>1)assert.ok(Object.values(result.certificate.practiceStarts).some(cp=>cp.state.dual));
}
console.log('Full Dual generation, mixed-mode transitions and resumable secondary checkpoint state passed.');

for(let tier=0;tier<4;tier++)for(let variant=0;variant<2;variant++){
 const difficulty=tier*3,p=plan(ctx,{difficulty,sections:[{mode:'dualWave',tiles:60,speedTier:tier}]});
 const built=rebuild(ctx,()=>{},{entries:[{level:p.level,difficulty,variant,random:()=>.1}]});
 const cert=built.data[0],l={...p.level,objects:cert.objects,gaps:cert.gaps},actions=fairness.decode(cert.route);
 assert.ok(l.objects.some(o=>o.dualGate&&o.side==='island'));
 for(let delay=0;delay<=cert.lag;delay++)assert.ok(replay(ctx,l,actions,delay).win);
 for(const h of [0,1])assert.ok(!replay(ctx,l,Array(actions.length).fill(h)).win);
}
console.log('Asymmetric Dual: two Ship/Wave reference profiles at four speeds, all delayed replays passed.');

const dualWaveIntegration={name:'Dual Wave integration',difficulty:0,bpm:120,searchAlternatives:false,interactionSearches:0,maxTimingRepairs:0,maxCenterMoves:0,timingWindowRadius:2,attempts:3};
for(const sections of [[{mode:'dualWave',tiles:50}],[{mode:'cube',tiles:50},{mode:'dualWave',tiles:60},{mode:'robot',tiles:50}]]){
 const result=generate(ctx,{...dualWaveIntegration,sections});
 const actions=fairness.decode(result.certificate.route);
 assert.equal(result.quality.referenceReplayPasses,9);
 assert.equal(result.quality.shortcutAudit.sectionBypasses,0);
 assert.ok(result.quality.nearTimingPassRatio>=.7);
 assert.ok(result.quality.difficultyProfile.sections.find(s=>s.mode==='dualWave').architecture.secondaryVerticalRangePx>0);
 for(const [x,cp] of Object.entries(result.certificate.practiceStarts)){
  const player=ctx.PulseCampaign.fresh(result.level,Number(x));
  if(player.mode==='dualWave')assert.equal(player.dual.mode,'wave');
  assert.ok(fairness.run(ctx,result.level,actions,0,player,cp.tick).win);
 }
 if(sections.length>1)assert.ok(Object.values(result.certificate.practiceStarts).some(cp=>cp.state.dual?.mode==='wave'));
}
console.log('Full asymmetric Dual generation, timing gates and secondary checkpoints passed.');

const gravityIntegration={name:'Gravity integration',difficulty:0,bpm:120,searchAlternatives:false,interactionSearches:0,maxTimingRepairs:0,maxCenterMoves:0,timingWindowRadius:2,attempts:3};
assert.throws(()=>plan(ctx,{sections:[{mode:'ship',tiles:72,gravity:-1}]}),/gravity/);
assert.throws(()=>plan(ctx,{sections:[{mode:'cube',tiles:72,gravity:0}]}),/gravity/);
for(const sections of [[{mode:'cube',gravity:-1,tiles:72}],[{mode:'robot',gravity:-1,tiles:72}],[{mode:'cube',tiles:50},{mode:'cube',gravity:-1,tiles:72},{mode:'cube',gravity:1,tiles:72}]]){
 const result=generate(ctx,{...gravityIntegration,sections});
 const actions=fairness.decode(result.certificate.route);
 assert.equal(result.quality.referenceReplayPasses,9);
 assert.equal(result.quality.shortcutAudit.sectionBypasses,0);
 assert.ok(result.quality.nearTimingPassRatio>=.7);
 assert.ok(result.level.objects.some(o=>o.inverted));
 assert.ok(result.quality.difficultyProfile.sections.some(s=>s.gravity===-1));
 for(const [x,cp] of Object.entries(result.certificate.practiceStarts)){
  const player=ctx.PulseCampaign.fresh(result.level,Number(x));
  assert.ok(fairness.run(ctx,result.level,actions,0,player,cp.tick).win);
 }
 if(sections.length>1){
  assert.ok(result.level.portals.slice(1).every(p=>!p.reset&&p.kind==='gravity'));
  assert.ok(Object.values(result.certificate.practiceStarts).some(cp=>cp.state.gravity===-1));
 }
}
console.log('Full gravity generation, reversed Cube and Robot, quality gates and checkpoint restoration passed.');

const miniIntegration={name:'Mini integration',difficulty:0,bpm:120,searchAlternatives:false,interactionSearches:0,maxTimingRepairs:0,maxCenterMoves:0,timingWindowRadius:2,attempts:3};
assert.throws(()=>plan(ctx,{sections:[{mode:'ufo',size:20,tiles:72}]}),/size/);
assert.throws(()=>plan(ctx,{sections:[{mode:'cube',size:21,tiles:72}]}),/size/);
for(let tier=0;tier<4;tier++)for(const mode of ['cube','robot','ship','wave']){
 const difficulty=tier*3,p=plan(ctx,{difficulty,sections:[{mode,size:20,tiles:72,speedTier:tier}]});
 const built=rebuild(ctx,()=>{},{entries:[{level:p.level,difficulty,variant:0,random:()=>.1}]});
 const cert=built.data[0],l={...p.level,objects:cert.objects,gaps:cert.gaps},actions=fairness.decode(cert.route);
 for(let delay=0;delay<=cert.lag;delay++)assert.ok(replay(ctx,l,actions,delay).win);
 for(const h of [0,1])assert.ok(!replay(ctx,l,Array(actions.length).fill(h)).win);
}
for(const sections of [...['cube','robot','ship','wave'].map(mode=>[{mode,size:20,tiles:72}]),[{mode:'cube',tiles:72},{mode:'cube',size:20,tiles:72},{mode:'cube',size:32,tiles:72}]]){
 const result=generate(ctx,{...miniIntegration,sections});
 const actions=fairness.decode(result.certificate.route);
 assert.equal(result.quality.referenceReplayPasses,9);
 assert.equal(result.quality.shortcutAudit.sectionBypasses,0);
 assert.ok(result.quality.nearTimingPassRatio>=.7);
 assert.ok(result.quality.difficultyProfile.sections.some(s=>s.bodySize===20));
 for(const [x,cp] of Object.entries(result.certificate.practiceStarts))assert.ok(fairness.run(ctx,result.level,actions,0,ctx.PulseCampaign.fresh(result.level,Number(x)),cp.tick).win);
 if(sections.length>1){
  assert.ok(result.level.portals.slice(1).every(p=>!p.reset&&p.kind==='size'));
  assert.ok(Object.values(result.certificate.practiceStarts).some(cp=>cp.state.size===20));
 }
}
console.log('Mini generation: four modes, four speeds, full quality gates and checkpoints passed.');

assert.ok(!catalog.candidates({mode:'robot',difficulty:6,used:[],random:()=>0}).includes(44));
assert.ok([44,45].includes(catalog.candidates({mode:'robot',difficulty:6,used:[],random:()=>0,specialInteractions:true})[0]));
for(const [mode,tier,tiles] of [['cube',1,32],['robot',2,72]]){
 const result=generate(ctx,{seed:123,difficulty:tier*3,bpm:120,sections:[{mode,specialInteractions:true,tiles,speedTier:tier}],searchAlternatives:false,interactionSearches:0,maxTimingRepairs:0,maxCenterMoves:0,timingWindowRadius:2,attempts:2});
 assert.ok(result.quality.motifs.includes(44));assert.equal(result.quality.referenceReplayPasses,7);
 assert.equal(result.quality.shortcutAudit.sectionBypasses,0);assert.ok(result.quality.nearTimingPassRatio>=.6);
 const pads=result.quality.interactionAudit.items.filter(o=>o.effect==='gravity');
 assert.equal(pads.length,2);
 for(const pad of pads){assert.equal(pad.usedDelays.length,7);assert.equal(pad.referencePassesWithout.length,0);assert.equal(pad.status,'reference-dependent')}
}
console.log('Opt-in gravity transfer chamber: short and mixed motif levels, reference dependence and quality gates passed.');

assert.ok(!catalog.candidates({mode:'cube',difficulty:6,used:[],random:()=>0}).includes(45));
for(const [mode,tier,tiles,seed] of [['cube',2,72,123],['robot',2,72,123],['cube',3,32,123],['robot',2,32,124]]){
 const result=generate(ctx,{seed,difficulty:tier*3,bpm:120,sections:[{mode,specialInteractions:true,tiles,speedTier:tier}],searchAlternatives:false,interactionSearches:0,maxTimingRepairs:0,maxCenterMoves:0,timingWindowRadius:2,attempts:3});
 assert.ok(result.quality.motifs.includes(45));
 assert.equal(result.quality.referenceReplayPasses,result.certificate.lag+1);
 assert.equal(result.quality.shortcutAudit.sectionBypasses,0);
 assert.ok(result.quality.nearTimingPassRatio>=.95);
 const orbs=result.quality.interactionAudit.items.filter(o=>o.effect==='dash');
 assert.equal(orbs.length,1);
 for(const orb of orbs){assert.equal(orb.usedDelays.length,result.certificate.lag+1);assert.equal(orb.referencePassesWithout.length,0);assert.equal(orb.status,'reference-dependent')}
}
console.log('Opt-in Dash bridge: four accepted levels, required-on-reference orb and timing gates passed.');
