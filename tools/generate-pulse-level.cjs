/* General offline Pulse Circuit authoring API. No campaign files are overwritten. */
'use strict';
const rebuild=require('./rebuild-pulse-campaign.cjs');
const flight=require('./pulse-flight-catalog.cjs');
const art=require('./pulse-art-direction.cjs');
const fairness=require('./pulse-fairness.cjs');
const shortcutRepair=require('./pulse-shortcut-repair.cjs');
const alternative=require('./pulse-alternative-search.cjs');
const complex=require('./pulse-complex-repair.cjs');
const interactions=require('./pulse-interaction-audit.cjs');
const cleanup=require('./pulse-interaction-cleanup.cjs');
const placement=require('./pulse-orb-placement.cjs');
const windows=require('./pulse-timing-windows.cjs');
const timingRepair=require('./pulse-timing-repair.cjs');
const centering=require('./pulse-timing-centering.cjs');
const demand=require('./pulse-difficulty-profile.cjs');
const progressionPolicy=require('./pulse-progression-policy.cjs');
const challenge=require('./pulse-challenge-policy.cjs');
const rhythm=require('./pulse-rhythm-audit.cjs');
const rhythmOptimizer=require('./pulse-rhythm-optimizer.cjs');
const TILE=32, STEP=1/240, SPEEDS=[267.904,332.352,413.248,499.2];
const MODES=['cube','ship','wave','ufo','robot','ball','spider','swing','dual','dualWave'];
const THEMES=['masonry','industrial','arches','crystal','garden','city','station'];
const TAGS=['EINFACH','NORMAL','SCHWER','SCHWER+','SEHR SCHWER','EXTREM'];
function integer(v,min,max,label){
 if(!Number.isInteger(v)||v<min||v>max)throw new RangeError(label+' must be '+min+'..'+max);
 return v;
}
function rng(seed){let state=seed>>>0;return ()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296)}
function plan(ctx,config){
 if(!config||typeof config!=='object')throw new TypeError('Expected config object');
 const seed=integer(config.seed??123,0,4294967295,'seed'),difficulty=integer(config.difficulty??0,0,11,'difficulty');
 const bpm=integer(config.bpm??120,60,220,'bpm'),theme=integer(config.theme??0,0,ctx.PulseCampaign.palettes.length-1,'theme');
 const random=rng(seed),tag=TAGS[Math.floor(difficulty/2)],name=config.name??('Generated '+seed);
 if(typeof name!=='string'||!name.trim()||name.length>80)throw new Error('Invalid level name');
 let specs=config.sections;
 const progression=config.progression??(specs===undefined?'arc':'flat');
 if(!['arc','flat'].includes(progression))throw Error('progression must be arc or flat');
 if(specs===undefined){
  const pool=MODES.filter(m=>(difficulty>=2||m!=='wave')&&(m!=='ball'||config.includeBall===true)&&(m!=='spider'||config.includeSpider===true)&&(m!=='swing'||config.includeSwing===true)&&(m!=='dual'||config.includeDual===true)&&(m!=='dualWave'||config.includeDualWave===true));
  const count=integer(config.sectionCount??5,2,12,'sectionCount');
  specs=Array.from({length:count},(_,i)=>({mode:i===0||i===count-1?'cube':pool[Math.floor(random()*pool.length)]}));
 }
 if(!Array.isArray(specs)||!specs.length||specs.length>12)throw new Error('Provide 1..12 sections');
 const sections=[],portals=[],checkpoints=[0];let cursor=0,time=0;
 for(const [i,s] of specs.entries()){
  if(!s||!MODES.includes(s.mode))throw new Error('Unsupported mode in section '+i);
  const phase=specs.length===1?.5:i/(specs.length-1);
  const kind=phase<.15?'intro':phase<.35?'development':phase<.6?'drop':phase<.8?'variation':'finale';
  const reduction={intro:3,development:2,drop:0,variation:1,finale:0}[kind];
  const forced=s.flightPhrase===undefined?null:flight.phrases.find(p=>p.id===s.flightPhrase&&p.mode===s.mode&&p.minDifficulty<=difficulty);
  if(s.flightPhrase!==undefined&&!forced)throw Error('Invalid or unavailable flight phrase in section '+i);
  const target=progression==='arc'?Math.max(0,difficulty-reduction,forced?.minDifficulty??0):difficulty;
  const designDifficulty=integer(s.difficulty??target,0,difficulty,'section difficulty');
  if(forced&&forced.minDifficulty>designDifficulty)throw Error('Flight phrase requires higher section difficulty in section '+i);
  const tier=integer(s.speedTier??(progression==='arc'||s.difficulty!==undefined?Math.floor(designDifficulty/4):Math.min(3,Math.floor(difficulty/4)+(phase>=.35&&phase<.8&&difficulty>=4?1:0))),0,3,'speedTier');
  const speed=SPEEDS[tier];
  if(s.specialInteractions!==undefined&&(typeof s.specialInteractions!=='boolean'||!['cube','robot'].includes(s.mode)||s.gravity===-1))throw Error('specialInteractions requires normal-gravity Cube or Robot');
  if(s.size!==undefined&&(!['cube','robot','ship','wave'].includes(s.mode)||![20,32].includes(s.size)))throw Error('size must be 20 or 32 for Cube, Robot, Ship or Wave');
  if(s.gravity!==undefined&&(!['cube','robot'].includes(s.mode)||![1,-1].includes(s.gravity)))throw Error('gravity must be 1 or -1 for Cube or Robot');
  if(s.tiles!==undefined&&s.beats!==undefined)throw new Error('Choose tiles or beats, not both');
  const defaultBeats=Math.max(8,Math.min(64,Math.round(64*TILE/speed*bpm/60)));
  const beats=s.tiles===undefined?integer(s.beats??defaultBeats,8,64,'beats'):null;
  // Beat-defined sections keep exact time. Geometry still uses local 32px units.
  const length=beats===null?integer(s.tiles,30,128,'tiles')*TILE:speed*beats*60/bpm;
  if(length<30*TILE||length>128*TILE)throw new Error('Section length must be 30..128 tiles; adjust beats or speed');
  if(i)checkpoints.push(cursor);
  sections.push({start:cursor,end:cursor+length,mode:s.mode,speed,theme,kind,designDifficulty,...(s.gravity!==undefined?{gravity:s.gravity}:{}),...(s.size!==undefined?{size:s.size}:{}),...(s.specialInteractions===true?{specialInteractions:true}:{}),startTime:time,beats:beats??length/speed*bpm/60,...(s.flightPhrase?{flightPhrase:s.flightPhrase}:{})});
  const previous=sections[i-1],gravityOnly=previous?.mode===s.mode&&['cube','robot'].includes(s.mode)&&(s.gravity!==undefined||previous.gravity!==undefined);
  const sizeOnly=previous?.mode===s.mode&&['cube','robot','ship','wave'].includes(s.mode)&&(s.size!==undefined||previous.size!==undefined);
  portals.push({x:cursor,mode:s.mode,speed,speedTier:tier,reset:!(gravityOnly||sizeOnly),kind:gravityOnly?'gravity':sizeOnly?'size':kind,...(s.gravity!==undefined||gravityOnly?{gravity:s.gravity??1}:{}),...(s.size!==undefined||sizeOnly?{size:s.size??32}:{})});
  cursor+=length;time+=length/speed;
 }
 const [color,alt,sky,ink]=ctx.PulseCampaign.palettes[theme],last=sections.at(-1),end=cursor+6*TILE;
 return {seed,difficulty,progression,level:{name,tag,bpm,color,alt,sky,ink,themeIndex:theme,architecture:THEMES[theme%THEMES.length],rev:2,speed:sections[0].speed,beat:sections[0].speed*60/bpm,sections,portals,checkpoints,end,seconds:time+6*TILE/last.speed,objects:[],gaps:[]}};
}
function replay(ctx,level,actions,delay=0){
 const {fresh,step}=ctx.PulseCampaign,p=fresh(level);let ticks=0;
 for(;ticks<actions.length&&!p.dead&&!p.win;ticks++){
  const h=ticks>=delay&&!!actions[ticks-delay];
  if(h&&!p.held)p.buffer=Math.max(p.buffer||0,STEP*5);
  step(p,h,STEP);
 }
 return {win:p.win,dead:p.dead,portals:p.portalIndex,ticks,x:p.x};
}
function analyze(ctx,level,certificate,report,tuned=null){
 const actions=certificate.route.flatMap(([h,n])=>Array(n).fill(h)),passes=[];
 for(let delay=0;delay<=certificate.lag;delay++){
  const result=replay(ctx,level,actions,delay);
  if(!result.win||result.portals!==level.portals.length)throw Error('Replay failed at delay '+delay);
  passes.push(delay);
 }
 const blank=Array(actions.length).fill(0),held=Array(actions.length).fill(1);
 const passive=[replay(ctx,level,blank).win,replay(ctx,level,held).win];
 if(passive.some(Boolean))throw Error('Trivial constant-input completion');
 const families=new Set(report.groundPhrases.map(p=>p.family));
 const flightIds=new Set(report.flightPhrases.map(p=>p.id));
 const flightFamilies=new Set(report.flightPhrases.map(p=>p.family));
 const phrases=new Set(report.motifs),minimum=Math.min(3,report.motifs.length);
 if(phrases.size<minimum)throw Error('Insufficient ground motif variety');
 const density=level.sections.map(s=>({mode:s.mode,objects:level.objects.filter(o=>o.x>=s.start&&o.x<s.end).length}));
 if(density.some(s=>s.objects===0))throw Error('Empty gameplay section');
 const earlyLate=[];
 const edges=[];for(let i=2;i<actions.length-2;i++)if(actions[i]!==actions[i-1])edges.push(i);
 // Sample independent edge shifts in both directions. These are diagnostic,
 // not a proof of every possible timing variation or of unique routing.
 const stride=Math.max(1,Math.ceil(edges.length/12));
 for(let k=0;k<edges.length;k+=stride){
  const tick=edges[k];
  for(const delta of [-2,2]){
   const changed=actions.slice();
   if(delta<0&&actions[tick-2]===actions[tick-1])changed.fill(actions[tick],tick-2,tick);
   else if(delta>0&&actions[tick]===actions[tick+1])changed.fill(actions[tick-1],tick,tick+2);
   else continue;
   earlyLate.push({tick,delta,win:replay(ctx,level,changed).win});
  }
 }
 return {...report,distinctGroundMotifs:phrases.size,distinctGroundFamilies:families.size,distinctFlightPhrases:flightIds.size,distinctFlightFamilies:flightFamilies.size,sectionDensity:density,constantInputBypasses:passive,referenceReplayPasses:passes.length,edgeShiftTests:earlyLate.length,edgeShiftPassed:earlyLate.filter(e=>e.win).length,failedEdgeShifts:earlyLate.filter(e=>!e.win),manualPlaytestRequired:true,uniqueRouteProven:false,...(tuned?{timingOptimization:tuned.optimization,timingAudit:fairness.summarize(level,tuned.audit,tuned.trace),timingProbes:tuned.audit.probes,shortcutAudit:fairness.shortcuts(ctx,level,tuned.actions,tuned.trace)}:{})};
}
function generate(ctx,config={}){
 if(config.blueprint!==undefined)return require('./pulse-authored-level.cjs').certify(ctx,config);
 const planned=plan(ctx,config),{seed,difficulty}=planned;
 const artTheme=art.themeFor(config.artTheme??config.theme??0).id;
 const attempts=integer(config.attempts??4,1,12,'attempts'),failures=[];
 const maxProgressionAdjustments=integer(config.maxProgressionAdjustments??(planned.progression==='arc'?1:0),0,3,'maxProgressionAdjustments');
 const raiseChallenge=config.raiseChallenge??(planned.progression==='arc');
 if(typeof raiseChallenge!=='boolean')throw Error('raiseChallenge must be boolean');
 const targets=planned.level.sections.map(s=>s.designDifficulty),adjustments=[];
 let candidatePlan=planned.level,best=null,adjustedSeed=null;
 const maxRepairs=integer(config.maxShortcutRepairs??4,0,8,'maxShortcutRepairs');
 const strictShortcuts=config.strictShortcuts??true;
 if(typeof strictShortcuts!=='boolean')throw Error('strictShortcuts must be boolean');
 const searchAlternatives=config.searchAlternatives??true;
 if(typeof searchAlternatives!=='boolean')throw Error('searchAlternatives must be boolean');
 const maxComplexRepairs=integer(config.maxComplexRepairs??1,0,3,'maxComplexRepairs');
 const maxUnusedInteractions=integer(config.maxUnusedInteractions??8,0,32,'maxUnusedInteractions');
 const maxOrbMoves=integer(config.maxOrbMoves??4,0,16,'maxOrbMoves');
 const maxTimingRepairs=integer(config.maxTimingRepairs??1,0,3,'maxTimingRepairs');
 const maxCenterMoves=integer(config.maxCenterMoves??(maxTimingRepairs?1:0),0,3,'maxCenterMoves');
 const rhythmArchitecture=config.rhythmArchitecture??(planned.progression==='arc');
 if(typeof rhythmArchitecture!=='boolean')throw Error('rhythmArchitecture must be boolean');
 const maxRhythmMoves=integer(config.maxRhythmMoves??(planned.progression==='arc'?1:0),0,3,'maxRhythmMoves');
 const timingWindowRadius=integer(config.timingWindowRadius??8,1,16,'timingWindowRadius');
 const timingWindowBudget=integer(config.timingWindowBudget??2000000,0,8000000,'timingWindowBudget');
 const interactionSearches=integer(config.interactionSearches??4,0,16,'interactionSearches');
 const searchWidth=integer(config.searchWidth??24,8,64,'searchWidth'),searchStride=integer(config.searchStride??12,4,24,'searchStride');
 const minTimingPass=config.minTimingPass??(difficulty<4?.70:difficulty<8?.60:.50);
 if(typeof minTimingPass!=='number'||!Number.isFinite(minTimingPass)||minTimingPass<0||minTimingPass>1)throw Error('minTimingPass must be 0..1');
 for(let attempt=0;attempt<attempts;attempt++){
  const candidateSeed=adjustedSeed??((seed+Math.imul(attempt,2654435761))>>>0);
  try{
   const {data,report}=rebuild(ctx,()=>{},{entries:[{level:candidatePlan,difficulty,variant:candidateSeed%12,random:rng(candidateSeed),rhythmArchitecture}]});
   const raw=data[0],base={...candidatePlan,objects:raw.objects,gaps:raw.gaps};
   const initial=fairness.optimize(ctx,base,raw,report[0]);
   const fixed=shortcutRepair.repair(ctx,base,initial,{maxRepairs,minTimingPass});
   if(strictShortcuts&&fixed.repair.after)throw Error('Shortcut quality gate: '+JSON.stringify(fixed.repair.remaining));
   const cleaned=cleanup.clean(ctx,fixed.level,fixed.tuned,{maxRemovals:maxUnusedInteractions});
   const placed=placement.optimize(ctx,cleaned.level,cleaned.tuned,{maxMoves:maxOrbMoves});
   const timed=maxTimingRepairs?timingRepair.repair(ctx,placed.level,placed.tuned,{maxRepairs:maxTimingRepairs}):{level:placed.level,tuned:placed.tuned,repair:{attempted:0,checked:0,accepted:0,changes:[],disabled:true}};
   const centered=maxCenterMoves?centering.optimize(ctx,timed.level,timed.tuned,{maxMoves:maxCenterMoves}):{level:timed.level,tuned:timed.tuned,centering:{attempted:0,quickPassed:0,rescans:0,accepted:0,changes:[],disabled:true}};
   const rhythmic=rhythmOptimizer.optimize(ctx,centered.level,centered.tuned,{maxMoves:maxRhythmMoves});
   const advanced=searchAlternatives?complex.correct(ctx,rhythmic.level,rhythmic.tuned,{maxRepairs:maxComplexRepairs,minTimingPass,width:searchWidth,stride:searchStride}):null;
   const tuned=advanced?.tuned??rhythmic.tuned,certificate=tuned.certificate;
   const level=art.decorate({...((advanced?.level)??rhythmic.level),practiceStarts:certificate.practiceStarts,practiceGuide:certificate.practiceGuide},artTheme,candidateSeed);
   const quality=analyze(ctx,level,certificate,tuned.report,tuned);
   const near=tuned.audit.probes.filter(p=>Math.abs(p.delta)===2),ratio=near.length?near.filter(p=>p.win).length/near.length:0;
   quality.nearTimingPassRatio=ratio;quality.minimumTimingPassRatio=minTimingPass;
   if(ratio<minTimingPass)throw Error('Timing quality gate: '+ratio.toFixed(3)+' < '+minTimingPass);
   quality.shortcutRepair=fixed.repair;quality.strictShortcuts=strictShortcuts;
   if(advanced){quality.alternativeSearch=advanced.scan;quality.complexRepair=advanced.complexRepair;}
   quality.interactionCleanup=cleaned.cleanup;
   quality.orbPlacement=placed.placement;
   quality.timingRepair=timed.repair;
   quality.timingCentering=centered.centering;
   quality.interactionAudit=interactions.scan(ctx,level,certificate,{maxSearches:interactionSearches});
   quality.rhythm=rhythm.audit(level,tuned.trace,tuned.actions);
   quality.rhythmOptimization=rhythmic.optimization;
   quality.rhythmArchitecture={enabled:rhythmArchitecture,alignments:report[0].rhythmArchitecture,accepted:report[0].rhythmArchitecture.length,stage:'initial-certified-layout',finalLayoutMayDiffer:true};
   quality.timingWindows=windows.scan(ctx,level,tuned.actions,tuned.trace,{radius:timingWindowRadius,budget:timingWindowBudget});
   quality.difficultyProfile=demand.profile(level,tuned.trace,quality.timingWindows,{...quality.interactionAudit,referenceCount:certificate.lag+1},difficulty);
   quality.progression={strategy:planned.progression,requestedDifficulty:difficulty,sections:level.sections.map((s,i)=>({section:i,phase:s.kind,mode:s.mode,designDifficulty:s.designDifficulty,speed:s.speed,measured:quality.difficultyProfile.sections[i]})),humanDifficultyCalibrated:false};
   quality.artTheme=level.visual.theme;quality.styledStructures=level.objects.filter(o=>o.visual).length;
   const assessment=progressionPolicy.assess(quality.difficultyProfile,targets);
   quality.progression.assessment=assessment;
   const challengeReport=challenge.assess(quality.difficultyProfile,targets);
   quality.progression.challenge=challengeReport;
   quality.progression.designThresholdsProvisional=true;
   const result={format:'pulse-generated-v1',seed,candidateSeed,difficulty,attempt:attempt+1,level,certificate,quality,failures};
   const lastAdjustment=adjustments.at(-1);
   if(!best||(lastAdjustment?.direction==='up'?challenge.better(best.quality.progression.challenge,challengeReport,lastAdjustment.section):progressionPolicy.better(best.quality.progression.assessment,assessment)))best=result;
   if(adjustments.length){adjustments.at(-1).accepted=best===result;adjustments.at(-1).after={issueCount:assessment.issueCount,excess:assessment.excess,issues:assessment.sections[adjustments.at(-1).section].issues,challenge:challengeReport.sections[adjustments.at(-1).section]};}
   if(adjustments.length>=maxProgressionAdjustments||attempt+1>=attempts||best!==result)break;
   const proposal=assessment.issueCount?progressionPolicy.propose(candidatePlan,assessment,config.sections):raiseChallenge?challenge.propose(candidatePlan,challengeReport,difficulty,config.sections):null;
   if(!proposal)break;
   adjustments.push({...proposal,accepted:false,before:{issueCount:assessment.issueCount,excess:assessment.excess,issues:assessment.sections[proposal.section].issues,challenge:challengeReport.sections[proposal.section]}});
   candidatePlan={...candidatePlan,sections:candidatePlan.sections.map((s,i)=>i===proposal.section?{...s,designDifficulty:proposal.to}:s)};
   adjustedSeed=candidateSeed;
  }catch(e){failures.push({candidateSeed,error:String(e.message||e)});if(best){if(adjustments.length)adjustments.at(-1).failure=String(e.message||e);break;}}
 }
 if(best){best.quality.progression.adjustments=adjustments;best.quality.progression.attemptedAdjustments=adjustments.length;best.quality.progression.acceptedAdjustments=adjustments.filter(a=>a.accepted).length;return best;}
 throw new Error('No certified level after '+attempts+' attempts: '+JSON.stringify(failures));
}
module.exports={generate,plan,replay,analyze,MODES};
if(require.main===module){
 const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
 const [input,output]=process.argv.slice(2);
 if(!input||!output)throw Error('Usage: node tools/generate-pulse-level.cjs config.json new-level.json');
 const ctx=vm.createContext({});ctx.window=ctx;
 vm.runInContext(fs.readFileSync(path.join(__dirname,'../pulse-circuit/campaign.js'),'utf8'),ctx);
 const result=generate(ctx,JSON.parse(fs.readFileSync(input,'utf8')));
 fs.writeFileSync(output,JSON.stringify(result,null,2)+'\n',{flag:'wx'});
 console.log(JSON.stringify(result.quality,null,2));
}
