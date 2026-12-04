/* Deterministic direct authoring. All coordinates are in world pixels,
   local to the section/structure except Y, which is measured from the top. */
'use strict';
const fairness=require('./pulse-fairness.cjs');
const art=require('./pulse-art-direction.cjs');
const STEP=1/240,TILE=32,F=372,CEILING=54,SPEEDS=[267.904,332.352,413.248,499.2];
const MODES=['cube','ship','wave','ufo','robot','ball','spider','swing','dual','dualWave','dualCustom'];
const TAGS=['EINFACH','NORMAL','SCHWER','SCHWER+','SEHR SCHWER','EXTREM'];
function check(ok,msg){if(!ok)throw Error('Blueprint: '+msg)}
function num(v,min,max,label){check(Number.isFinite(v)&&v>=min&&v<=max,label);return v}
function int(v,min,max,label){check(Number.isInteger(v),label);return num(v,min,max,label)}
function array(v,label,max){check(Array.isArray(v)&&v.length<=max,label);return v}
const clone=v=>JSON.parse(JSON.stringify(v));
const group=v=>typeof v==='string'&&/^[a-zA-Z0-9_-]{1,48}$/.test(v)||Number.isInteger(v)&&v>=0&&v<=9999;
function polygon(o){
 const pts=array(o.vertices,'polygon vertices',24);
 check(pts.length>=3,'polygon needs at least three vertices');
 for(const p of pts){check(Array.isArray(p)&&p.length===2,'vertex pair');num(p[0],0,o.w,'vertex x');num(p[1],0,o.h,'vertex y')}
 let sign=0;
 for(let i=0;i<pts.length;i++){
  const a=pts[i],b=pts[(i+1)%pts.length];
  for(const p of pts){
   const k=(b[0]-a[0])*(p[1]-a[1])-(b[1]-a[1])*(p[0]-a[0]);
   if(Math.abs(k)<1e-8)continue;
   if(!sign)sign=Math.sign(k);
   check(Math.sign(k)===sign,'polygon must be convex and ordered');
  }
 }
 check(sign!==0,'degenerate polygon');
}
function motion(o){
 const m=o.motion;
 check(m&&typeof m==='object'&&!Array.isArray(m),'motion');
 for(const k of ['dx','dy'])num(m[k]??0,-256,256,'motion '+k);
 num(m.period??2,.5,60,'motion period');num(m.startTime??0,0,60,'motion delay');num(m.phase??0,0,1,'motion phase');
 check(m.once===undefined||typeof m.once==='boolean','motion once');
 check(m.ease===undefined||['linear','smooth'].includes(m.ease),'motion easing');
 check(m.group===undefined||group(m.group),'motion group');
 if(o.type==='block'){check(!m.dx,'platform must move vertically');check(Math.min(o.y,o.y+(m.dy??0))>=CEILING&&Math.max(o.y,o.y+(m.dy??0))+o.h<=F,'platform leaves playfield')}
}
function validateObject(o,length){
 check(o&&['block','hazard','saw','spike','orb','pad','ramp','deco'].includes(o.type),'object type');
 num(o.x,0,length,'object x');num(o.w,.1,length,'object width');check(o.x+o.w<=length+1e-6,'object exceeds section');
 num(o.y,0,F,'object y');num(o.h,.1,F,'object height');check(o.y+o.h<=F+1e-6,'object outside playfield');
 if(o.vertices!==undefined){check(['ramp','hazard'].includes(o.type),'polygon object type');polygon(o)}
 if(o.type==='ramp'){
  check(o.vertices!==undefined,'ramp vertices required');num(o.riseLeft,0,o.h,'ramp left');num(o.riseRight,0,o.h,'ramp right');
  const expected=o.ceilingRamp?[[0,0],[o.w,0],[o.w,o.riseRight],[0,o.riseLeft]]:[[0,o.riseLeft],[o.w,o.riseRight],[o.w,o.h],[0,o.h]];
  check(JSON.stringify(o.vertices)===JSON.stringify(expected),'ramp surface must match polygon');
 }
 if(o.type==='spike')check(o.direction===undefined||['up','down','left','right'].includes(o.direction),'spike direction');
 if(o.type==='saw')check(o.w===o.h,'saw must be square');
 if(o.type==='orb'){check(o.effect===undefined||['gravity','reverse','dash','gravityDash','teleport'].includes(o.effect),'orb effect');if(o.strength!==undefined)num(o.strength,0,2000,'orb strength')}
 if(o.type==='pad'){check(o.effect===undefined||o.effect==='gravity','pad effect');check(o.mount===undefined||o.mount==='ceiling','pad mount');if(o.strength!==undefined)num(o.strength,0,2000,'pad strength')}
 if(o.motion!==undefined){check(['block','hazard','spike','saw'].includes(o.type),'unsupported moving object');motion(o)}
 if(o.physicalGroup!==undefined)check(['hazard','spike','saw'].includes(o.type)&&group(o.physicalGroup),'physical group');
 if(o.visualGroup!==undefined)check(o.type==='deco'&&group(o.visualGroup),'visual group');
}
// Independent walkable surfaces must not share horizontal space.
// A support is exempt only if it physically touches its containing platform.
function platformLayoutAudit(level,allowLayered=false){
 const blocks=level.objects.filter(o=>['block','ramp'].includes(o.type)).sort((a,b)=>a.x-b.x),violations=[],eps=1e-6;
 const supports=blocks.filter(o=>o.structureRole==='support');
 const parent=(o,p)=>o!==p&&p.type==='block'&&p.structureRole!=='support'&&o.x>=p.x-eps&&o.x+o.w<=p.x+p.w+eps&&Math.abs(o.y-p.y-p.h)<=eps;
 for(const o of supports)if(o.type!=='block'||Math.abs(o.y+o.h-F)>eps||blocks.filter(p=>parent(o,p)).length!==1)violations.push({kind:'invalid-support',x:o.x,y:o.y});
 for(let i=0;i<blocks.length;i++)for(let j=i+1;j<blocks.length&&blocks[j].x<blocks[i].x+blocks[i].w-eps;j++){
  const a=blocks[i],b=blocks[j],dx=Math.min(a.x+a.w,b.x+b.w)-Math.max(a.x,b.x);
  if(dx<=eps)continue;
  if(a.structureRole==='support'&&parent(a,b)||b.structureRole==='support'&&parent(b,a))continue;
  const dy=Math.min(a.y+a.h,b.y+b.h)-Math.max(a.y,b.y);
  // Deliberate, labelled solid shelves form distinct playable lanes. Physical overlap remains forbidden.
  if(allowLayered&&a.layered===true&&b.layered===true&&dy<=-52)continue;
  violations.push({kind:dy>eps?'physical-overlap':'stacked-platforms',a:{x:a.x,y:a.y,w:a.w,h:a.h},b:{x:b.x,y:b.y,w:b.w,h:b.h},overlap:dx});
 }
 return {platforms:blocks.length-supports.length,supports:supports.length,violations,passed:violations.length===0};
}

function compile(ctx,config){
 const b=config.blueprint;check(b&&typeof b==='object','missing blueprint');
 const name=config.name??b.name??'Authored level';check(typeof name==='string'&&name.trim()&&name.length<=80,'name');
 const seed=int(config.seed??123,0,4294967295,'seed'),difficulty=int(config.difficulty??0,0,11,'difficulty'),theme=int(config.theme??0,0,ctx.PulseCampaign.palettes.length-1,'theme'),bpm=int(config.bpm??120,60,220,'BPM');
 const specs=array(b.sections,'sections',64);check(specs.length>0,'empty sections');
 const templates=b.templates??{};check(templates&&typeof templates==='object'&&!Array.isArray(templates)&&Object.keys(templates).length<=128,'templates');
 const sections=[],portals=[],checkpoints=[0],objects=[],gaps=[],movingHazards=[],movingPlatforms=[],physicalHazards=[],motionTriggers=[],visualTriggers=[];
 let cursor=0,time=0;
 const lengths=specs.map(s=>{check(s&&typeof s==='object','section');check(!(s.length!==undefined&&s.tiles!==undefined),'choose length or tiles');return s.length===undefined?int(s.tiles,1,480,'section tiles')*TILE:num(s.length,TILE,15360,'section length')});
 const total=lengths.reduce((a,b)=>a+b,0);check(total<=96000,'level too long');
 const addTrigger=(t,offset,length,speed,baseTime)=>{
  check(t&&group(t.group),'trigger group');num(t.x,0,length,'trigger x');
  const x=cursor+offset+t.x,at=baseTime+(offset+t.x)/speed;
  if(t.property==='motion'){motionTriggers.push({x,time:at,group:t.group});return}
  check(['rotation','scale','opacity','color'].includes(t.property),'trigger property');
  num(t.duration??0,0,60,'trigger duration');check(t.ease===undefined||['linear','smooth'].includes(t.ease),'trigger easing');
  if(t.property==='color')check(typeof t.value==='string'&&/^#[0-9a-f]{6}$/i.test(t.value),'color');
  else {const limits=t.property==='rotation'?[-3600,3600]:t.property==='scale'?[.25,3]:[0,1];num(t.value,...limits,'trigger value')}
  visualTriggers.push({x,time:at,group:t.group,property:t.property,value:t.value,duration:t.duration??0,ease:t.ease??'smooth'});
 };
 for(const [i,s] of specs.entries()){
  const length=lengths[i],mode=s.mode;check(MODES.includes(mode),'section mode '+i);
  if(mode==='dualCustom')check(Array.isArray(s.dualModes)&&s.dualModes.length===2&&s.dualModes.every(m=>ctx.PulseCampaign.individualModes.includes(m)),'dual pair');
  else check(s.dualModes===undefined,'dualModes only for dualCustom');
  const primary=mode==='dualCustom'?s.dualModes[0]:mode;
  check(s.gravity===undefined||['cube','robot'].includes(primary)&&[1,-1].includes(s.gravity),'gravity mode');
  check(s.size===undefined||ctx.PulseCampaign.individualModes.includes(primary)&&[20,32].includes(s.size),'size mode');
  const tier=int(s.speedTier??0,0,3,'speed tier'),speed=SPEEDS[tier],prev=sections.at(-1);
  const changed=!prev||prev.mode!==mode||JSON.stringify(prev.dualModes)!==JSON.stringify(s.dualModes);
  check(s.reset===undefined||typeof s.reset==='boolean','reset');
  check(!changed||s.reset!==false,'changed mode needs reset');
  const reset=changed||s.reset===true;
  const gravity=s.gravity??(reset?1:prev.gravity??1),size=s.size??(reset?32:prev.size??32);
  if(s.teleportY!==undefined)num(s.teleportY,CEILING+16,F-16,'teleport target');
  const phase=cursor/total,kind=s.kind??(phase<.15?'intro':phase<.35?'development':phase<.6?'drop':phase<.8?'variation':'finale');
  check(['intro','development','drop','variation','finale','authored'].includes(kind),'section phase');
  const sec={start:cursor,end:cursor+length,mode,speed,theme,kind,designDifficulty:int(s.difficulty??difficulty,0,difficulty,'section difficulty'),startTime:time,beats:length/speed*bpm/60,...(s.dualModes?{dualModes:s.dualModes.slice()}:{}),...(gravity===-1?{gravity}:{}),...(size===20?{size}:{})};
  if(s.chapter!==undefined){check(typeof s.chapter==='string'&&s.chapter.trim()&&s.chapter.length<=40,'chapter name');sec.chapter=s.chapter}
  if(s.artTheme!==undefined){art.themeFor(s.artTheme);sec.artTheme=s.artTheme}
  sections.push(sec);
  if(i&&s.checkpoint!==false)checkpoints.push(cursor);
  const speedChanged=!prev||prev.speed!==speed,gravityChanged=s.gravity!==undefined,sizeChanged=s.size!==undefined;
  if(reset||speedChanged||gravityChanged||sizeChanged||s.teleportY!==undefined){
   portals.push({x:cursor,mode,speed,speedTier:tier,reset,kind:s.teleportY!==undefined?'teleport':reset?'mode':gravityChanged?'gravity':sizeChanged?'size':'speed',...(s.dualModes?{dualModes:s.dualModes.slice()}:{}),...(gravityChanged?{gravity}:{}),...(sizeChanged?{size}:{}),...(s.teleportY!==undefined?{teleportY:s.teleportY}:{})});
  }
  function place(src,offset=0,yOffset=0,localLength=length){
   for(const raw of array(src.objects??[],'objects',6000)){
    check(raw&&typeof raw==='object','object');
    const o={...clone(raw),x:raw.x+offset,y:raw.y+yOffset};
    check(Number.isFinite(raw.x)&&raw.x>=0&&raw.x+raw.w<=localLength+1e-6,'object outside structure');
    validateObject(o,length);o.x+=cursor;
    (o.physicalGroup!==undefined?physicalHazards:o.motion?(o.type==='block'?movingPlatforms:movingHazards):objects).push(o);
   }
   for(const g of array(src.gaps??[],'gaps',1000)){
    check(g&&typeof g==='object','gap');num(g.x,0,localLength,'gap x');num(g.w,1,localLength,'gap width');check(g.x+g.w<=localLength+1e-6&&offset+g.x+g.w<=length+1e-6&&!yOffset,'gap outside floor/structure');
    gaps.push({x:cursor+offset+g.x,w:g.w});
   }
   for(const t of array(src.triggers??[],'triggers',1000)){check(offset+ t.x<=length+1e-6,'trigger outside section');addTrigger(t,offset,localLength,speed,time)}
  }
  place(s);
  for(const p of array(s.place??[],'placements',256)){
   check(p&&typeof p.template==='string'&&Object.hasOwn(templates,p.template),'unknown structure');
   const template=templates[p.template];check(template&&typeof template==='object','structure');
   const span=num(template.width,1,length,'structure width'),x=num(p.x,0,length-span,'placement x'),y=num(p.y??0,-F,F,'placement y');
   place(template,x,y,span);
  }
  cursor+=length;time+=length/speed;
 }
 const byX=(a,b)=>a.x-b.x;
 for(const a of [objects,gaps,movingHazards,movingPlatforms,physicalHazards,motionTriggers,visualTriggers])a.sort(byX);
 check(objects.length+movingHazards.length+movingPlatforms.length+physicalHazards.length<=12000,'too many objects');
 check(motionTriggers.length+visualTriggers.length<=2000,'too many triggers');
 for(let i=1;i<gaps.length;i++)check(gaps[i-1].x+gaps[i-1].w<=gaps[i].x+1e-6,'overlapping gaps');
 for(const o of [...objects,...movingHazards,...movingPlatforms,...physicalHazards]){
  if(o.motion?.group!==undefined)check(motionTriggers.some(t=>t.group===o.motion.group),'unresolved motion group '+o.motion.group);
  if(o.physicalGroup!==undefined)check(visualTriggers.some(t=>t.group===o.physicalGroup&&['rotation','scale'].includes(t.property)),'unresolved physical group '+o.physicalGroup);
  if(o.visualGroup!==undefined)check(visualTriggers.some(t=>t.group===o.visualGroup),'unresolved visual group '+o.visualGroup);
 }
 const tail=int(b.tailTiles??6,0,24,'tail tiles')*TILE,end=cursor+tail;
 const [color,alt,sky,ink]=ctx.PulseCampaign.palettes[theme],last=sections.at(-1);
 check(config.miniPhysicsVersion===undefined||config.miniPhysicsVersion===2,'mini physics version');
 let level={...(config.miniPhysicsVersion===2?{miniPhysicsVersion:2}:{}),name,tag:TAGS[Math.floor(difficulty/2)],bpm,color,alt,sky,ink,themeIndex:theme,architecture:b.architecture??'industrial',rev:2,speed:sections[0].speed,beat:sections[0].speed*60/bpm,sections,portals,checkpoints,end,seconds:time+tail/last.speed,objects,gaps,movingHazards,movingPlatforms,physicalHazards,motionTriggers,visualTriggers};
 level=art.decorate(level,art.themeFor(config.artTheme??theme).id,seed);
 if(config.strictPlatformLayout===true){const q=platformLayoutAudit(level,config.layeredPlatformLayout===true);check(q.passed,'platform layout '+JSON.stringify(q.violations.slice(0,8)))}
 return {level,seed,difficulty};
}
function certifyRoute(ctx,config,compiled){
 const {level,seed,difficulty}=compiled,b=config.blueprint;
 const route=array(b.route,'reference input runs',60000);check(route.length>0,'reference route required');
 let ticks=0;
 for(const run of route){check(Array.isArray(run)&&run.length===2&&[0,1].includes(run[0]),'input run');ticks+=int(run[1],1,100000,'input length');check(ticks<=100000,'route too long')}
 const actions=fairness.decode(route),lag=int(b.lag??6,0,8,'lag ticks'),delays=[];
 for(let delay=0;delay<=lag;delay++){
  const r=fairness.run(ctx,level,actions,delay);
  check(r.win&&r.p.portalIndex===level.portals.length,'reference failed at delay '+delay+' x='+r.p.x.toFixed(2));
  delays.push(delay);
 }
 const trace=fairness.trace(ctx,level,actions);check(trace.win,'trace failed');
 const certificate={route:fairness.encode(actions),lag,practiceStarts:trace.practiceStarts,practiceGuide:trace.practiceGuide};
 const final={...level,practiceStarts:certificate.practiceStarts,practiceGuide:certificate.practiceGuide};
 for(const x of final.checkpoints.slice(1)){
  const q=certificate.practiceStarts[x];check(q,'missing checkpoint '+x);
  const result=fairness.run(ctx,final,actions,0,ctx.PulseCampaign.fresh(final,x),q.tick);
  check(result.win,'checkpoint failed '+x);
 }
 const constantInputBypasses=[0,1].map(h=>fairness.run(ctx,final,Array(actions.length).fill(h)).win);
 check(!constantInputBypasses.some(Boolean),'constant input bypass');
 const geometry=[...level.objects,...level.movingHazards,...level.movingPlatforms,...level.physicalHazards].filter(o=>o.type!=='deco');
 const sectionDensity=level.sections.map(s=>({mode:s.mode,objects:geometry.filter(o=>o.x>=s.start&&o.x<s.end).length}));
 check(sectionDensity.every((s,i)=>s.objects||level.gaps.some(g=>g.x>=level.sections[i].start&&g.x<level.sections[i].end)),'empty gameplay section');
 const audit=fairness.audit(ctx,final,actions,trace),near=audit.probes.filter(p=>Math.abs(p.delta)===2),ratio=near.length?near.filter(p=>p.win).length/near.length:0;
 const min=num(config.minTimingPass??.7,0,1,'minimum timing pass');
 check(ratio>=min,'timing pass '+ratio.toFixed(3)+' < '+min);
 const interactions=config.requiredInteractions===undefined?null:require('./pulse-required-interactions.cjs').scan(ctx,final,actions,lag,config.requiredInteractions);
 if(interactions)check(interactions.passed,'required interaction not activated on every delayed route');
 const necessity=config.interactionNecessity===undefined?null:require('./pulse-interaction-necessity.cjs').scan(ctx,final,actions,trace,config.requiredInteractions??[],config.interactionNecessity);
 if(necessity?.limits.strict){check(necessity.groups.length>0,'necessity audit requires interactions');check(!necessity.incomplete,'interaction necessity search incomplete');check(!necessity.bypasses,'required interaction bypass found');}
 const integration=config.mechanicIntegration===true?require('./pulse-mechanic-integration.cjs').scan(ctx,final,actions,lag):null;
 if(integration)check(integration.passed,'mechanic integration failed: '+JSON.stringify({objects:integration.interactions.filter(o=>!o.passed).map(o=>o.x),portals:integration.portals.filter(p=>!p.passed).map(p=>p.x)}));
 const shortcuts=fairness.shortcuts(ctx,final,actions,trace);
 if(config.strictShortcuts===true)check(shortcuts.sectionBypasses===0,'sampled section bypass');
 const deep=config.deepShortcuts===undefined?null:require('./pulse-deep-shortcuts.cjs').scan(ctx,final,actions,trace,config.deepShortcuts);
 if(deep?.limits.strict){check(!deep.incomplete,'deep shortcut search incomplete');check(!deep.periodicFullWins&&!deep.simplifications,'deep shortcut witness');}
 return {format:'pulse-generated-v1',source:'authored-blueprint',seed,difficulty,level:final,certificate,quality:{...(integration?{mechanicIntegration:integration}:{}),...(config.strictPlatformLayout===true?{platformLayout:platformLayoutAudit(final,config.layeredPlatformLayout===true)}:{}),...(necessity?{interactionNecessity:necessity}:{}),...(interactions?{requiredInteractions:interactions}:{}),...(deep?{deepShortcutAudit:deep}:{}),referenceReplayPasses:delays.length,checkpointReplayPasses:final.checkpoints.length-1,constantInputBypasses,sectionDensity,nearTimingPassRatio:ratio,minimumTimingPassRatio:min,edgeShiftTests:audit.tests,edgeShiftPassed:audit.passed,shortcutAudit:shortcuts,strictShortcuts:config.strictShortcuts===true,manualPlaytestRequired:true,uniqueRouteProven:false,artTheme:level.visual.theme,mechanics:{movingHazards:level.movingHazards.length,movingPlatforms:level.movingPlatforms.length,physicalHazards:level.physicalHazards.length,visualTriggers:level.visualTriggers.length,motionTriggers:level.motionTriggers.length,dualPairs:level.sections.filter(s=>s.dualModes).map(s=>s.dualModes)}}};
}
function certify(ctx,config,compiled=compile(ctx,config)){
 if(config.blueprint.route!==undefined)return certifyRoute(ctx,config,compiled);
 const lag=int(config.blueprint.lag??6,0,8,'lag ticks');
 const {routes,report}=require('./pulse-route-search.cjs').search(ctx,compiled.level,lag,config.routeSearch);
 const failures=[];
 for(const route of routes){
  try{
   const result=certifyRoute(ctx,{...config,blueprint:{...config.blueprint,route}},compiled);
   result.quality.routeSearch={...report,rejectedCandidates:failures,automatic:true};
   return result;
  }catch(e){failures.push(String(e.message||e))}
 }
 throw Error('Blueprint: no certified automatic route within search limits '+JSON.stringify({...report,failures}));
}
module.exports={compile,certify,platformLayoutAudit};
