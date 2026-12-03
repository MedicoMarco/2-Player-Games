'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const ctx=vm.createContext({});ctx.window=ctx;
for(const n of ['architecture','level-layouts','verified-layouts','campaign'])vm.runInContext(fs.readFileSync(path.join(__dirname,'../pulse-circuit',n+'.js'),'utf8'),ctx);
const {compile,certify}=require('./pulse-authored-level.cjs');
const {generate}=require('./generate-pulse-level.cjs');
const {LEVELS,individualModes,physicalPose}=ctx.PulseCampaign;
const source=LEVELS[0],v=ctx.PulseVerified.levels[0];
// Import an existing verified reference course to prove lossless authoring,
// not to replace any live campaign geometry.
const config={name:'Authored roundtrip',difficulty:0,bpm:source.bpm,minTimingPass:0,blueprint:{tailTiles:6,route:v.route,lag:v.lag,sections:source.sections.map((s,i)=>({length:s.end-s.start,mode:s.mode,speedTier:s.speed===267.904?0:1,objects:source.objects.filter(o=>o.x>=s.start&&o.x<s.end).map(o=>({...o,x:o.x-s.start})),gaps:source.gaps.filter(o=>o.x>=s.start&&o.x<s.end).map(o=>({...o,x:o.x-s.start}))}))}};
const result=generate(ctx,config);
assert.equal(result.source,'authored-blueprint');assert.equal(result.quality.referenceReplayPasses,v.lag+1);assert.equal(result.quality.checkpointReplayPasses,source.checkpoints.length-1);
assert.deepEqual(result.quality.constantInputBypasses,[false,false]);
assert.equal(JSON.stringify(result),JSON.stringify(certify(ctx,config)));
assert.throws(()=>certify(ctx,{...config,blueprint:{...config.blueprint,route:[[0,100]]}}),/reference failed/);
// A fully new authored assembly using all geometry buckets and group types.
const rich={difficulty:4,blueprint:{templates:{arch:{width:160,objects:[{type:'block',x:0,y:300,w:32,h:72},{type:'ramp',x:32,y:340,w:32,h:32,riseLeft:0,riseRight:32,vertices:[[0,0],[32,32],[32,32],[0,32]]},{type:'deco',x:80,y:160,w:32,h:32,visualGroup:'decor'}]}},sections:[
 {tiles:32,mode:'cube',place:[{template:'arch',x:64},{template:'arch',x:256}],objects:[
  {type:'orb',effect:'teleport',x:420,y:240,w:22,h:22},{type:'orb',effect:'gravityDash',x:470,y:180,w:22,h:22},{type:'pad',mount:'ceiling',effect:'gravity',x:530,y:54,w:32,h:8,strength:250,grid:true},
  {type:'saw',x:600,y:90,w:32,h:32,motion:{dy:64,period:2,group:'lift'}},{type:'block',x:700,y:260,w:64,h:12,motion:{dy:-64,period:2}},{type:'hazard',x:800,y:90,w:32,h:32,physicalGroup:'shape',motion:{dx:32,period:2}}
 ],triggers:[{x:32,group:'decor',property:'color',value:'#ffffff',duration:1},{x:64,group:'lift',property:'motion'},{x:128,group:'shape',property:'rotation',value:180,duration:1},{x:256,group:'shape',property:'scale',value:2,duration:1}]},
 {tiles:24,mode:'dualCustom',dualModes:['robot','wave'],speedTier:1,objects:[{type:'hazard',x:200,y:90,w:32,h:32}]},
 {tiles:16,mode:'dualCustom',dualModes:['robot','wave'],speedTier:2,size:20,teleportY:210,objects:[{type:'block',x:160,y:300,w:96,h:72}]},
 {tiles:16,mode:'cube',gravity:-1,objects:[{type:'spike',direction:'down',x:200,y:54,w:32,h:30}]}
 ]}};
const built=compile(ctx,rich).level;
assert.equal(built.objects.filter(o=>o.type==='ramp').length,2);assert.equal(built.movingHazards.length,1);assert.equal(built.movingPlatforms.length,1);assert.equal(built.physicalHazards.length,1);assert.equal(built.motionTriggers.length,1);assert.equal(built.visualTriggers.length,3);
assert.deepEqual(built.portals[1].dualModes,['robot','wave']);assert.equal(built.portals[2].reset,false);assert.equal(built.portals[2].teleportY,210);assert.equal(built.portals[3].gravity,-1);
assert.equal(physicalPose(built.physicalHazards[0],8,built).scale,2);
for(const a of individualModes)for(const b of individualModes)assert.deepEqual(compile(ctx,{blueprint:{sections:[{tiles:32,mode:'dualCustom',dualModes:[a,b]}]}}).level.portals[0].dualModes,[a,b]);
const reject=sections=>assert.throws(()=>compile(ctx,{blueprint:{sections}}),/Blueprint/);
reject([{tiles:32,mode:'cube',objects:[{type:'block',x:1020,y:340,w:32,h:32}]}]);
reject([{tiles:32,mode:'cube',objects:[{type:'block',x:100,y:340,w:32,h:12,motion:{dy:64,period:1}}]}]);
reject([{tiles:32,mode:'cube',objects:[{type:'hazard',x:100,y:340,w:32,h:32,physicalGroup:'missing'}]}]);
reject([{tiles:32,mode:'cube',objects:[{type:'hazard',x:100,y:340,w:32,h:32,vertices:[[0,0],[32,32],[32,0],[0,32]]}]}]);
reject([{tiles:32,mode:'dualCustom',dualModes:['cube','invalid']}]);
console.log('Authored level API: certified reference roundtrip, checkpoints, reusable structures, all 64 dual pairs, dynamic groups, portals and rejection tests passed.');

{
 const {search}=require('./pulse-route-search.cjs');
 // New assembly: ground jumps, a rotating/scaling hazard and a custom
 // mirrored dual pair, with no supplied input sequence.
 const cfg={name:'Automatic mixed mechanics',difficulty:2,minTimingPass:0.5,routeSearch:{width:48,budget:4000000,strides:[12,8,4]},blueprint:{lag:4,tailTiles:4,sections:[
  {tiles:24,mode:'cube',objects:[
   {type:'hazard',x:64,y:220,w:64,h:55},
   {type:'spike',direction:'up',x:240,y:342,w:32,h:30},
   {type:'hazard',x:480,y:336,w:32,h:32,physicalGroup:'shape'}
  ],triggers:[{x:320,group:'shape',property:'rotation',value:90,duration:1},{x:352,group:'shape',property:'scale',value:1.2,duration:1}]},
  {tiles:24,mode:'dualCustom',dualModes:['cube','cube'],objects:[
   {type:'spike',direction:'up',x:240,y:342,w:32,h:30},
   {type:'spike',direction:'down',x:240,y:54,w:32,h:30},
   {type:'spike',direction:'up',x:544,y:342,w:32,h:30},
   {type:'spike',direction:'down',x:544,y:54,w:32,h:30}
  ]}
 ]}};
 const result=certify(ctx,cfg);
 assert.equal(result.quality.referenceReplayPasses,5);assert.equal(result.quality.checkpointReplayPasses,1);
 assert.ok(result.quality.routeSearch.automatic);assert.deepEqual(result.quality.constantInputBypasses,[false,false]);
 assert.ok(result.quality.nearTimingPassRatio>=.5);assert.equal(result.quality.mechanics.physicalHazards,1);assert.deepEqual(result.quality.mechanics.dualPairs,[['cube','cube']]);
 const repeat=certify(ctx,cfg);assert.equal(JSON.stringify(result),JSON.stringify(repeat));
 const limited=search(ctx,compile(ctx,cfg).level,4,{budget:1,width:8,strides:[8]});
 assert.equal(limited.routes.length,0);assert.ok(limited.report.simulatedTicks<=1);assert.equal(limited.report.attempts[0].status,'budget-exhausted');
 assert.throws(()=>certify(ctx,{...cfg,routeSearch:{budget:1,width:8,strides:[8]}}),/no certified automatic route within search limits/);
 assert.throws(()=>search(ctx,compile(ctx,cfg).level,4,{width:0}),/invalid width/);
 console.log('Automatic route search:',JSON.stringify({replays:result.quality.referenceReplayPasses,checkpoints:result.quality.checkpointReplayPasses,timing:result.quality.nearTimingPassRatio,search:result.quality.routeSearch}));
}
