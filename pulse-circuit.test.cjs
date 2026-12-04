'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
// Compare values across the VM boundary without relying on realm-specific prototypes.
const dataEqual=(actual,expected)=>assert.deepEqual(structuredClone(actual),structuredClone(expected));
const ctx=vm.createContext({});ctx.window=ctx;
for(const name of ['architecture','level-layouts','verified-layouts','authored-campaign','campaign','game'])vm.runInContext(fs.readFileSync(path.join(__dirname,'pulse-circuit',name+'.js'),'utf8'),ctx,{filename:name+'.js'});
const {fresh,step,STEP}=ctx.PulseCircuit,LEVELS=ctx.PulseCampaign.LEGACY_LEVELS,verified=ctx.PulseVerified.levels;
assert.equal(LEVELS.length,12);
function input(p,held){if(held&&!p.held)p.buffer=Math.max(p.buffer||0,STEP*5);step(p,held,STEP)}
let runs=0,starts=0,orbCourses=0;
for(let i=0;i<LEVELS.length;i++){
 const l=LEVELS[i],v=verified[i],actions=v.route.flatMap(([h,n])=>Array(n).fill(Boolean(h)));
 assert.equal(l.layoutVersion,7);
 assert.equal(v.groundRevision,1);
 const groundFeatures=l.objects.filter(o=>o.groundFeature);
 assert.ok(groundFeatures.length>=2,l.name+' ground features');
 assert.ok(groundFeatures.every(o=>['spike','saw','hazard'].includes(o.type)));
 for(const o of groundFeatures)assert.ok(l.sections.some(s=>['cube','robot'].includes(s.mode)&&o.x>=s.start&&o.x+o.w<=s.end),l.name+' ground feature range');
 if(v.flightRevision){
  for(const sec of l.sections.filter(s=>['ship','wave','ufo'].includes(s.mode))){
   const features=l.objects.filter(o=>o.flightFeature&&o.x>=sec.start&&o.x<sec.end);
   assert.ok(features.length>=2,l.name+' flight features');
   assert.ok(features.every(o=>['spike','saw','hazard'].includes(o.type)));
  }
 }
 if(v.orbRevision){
  const indices=l.objects.map((o,j)=>o.phrase==='verified-orb'?j:-1).filter(j=>j>=0);
  assert.ok(indices.length>=1);
  const p=fresh(l),used=new Set();
  for(const h of actions){const before=p.orb;input(p,h);if(p.orb!==before)used.add(p.orb);if(p.dead||p.win)break}
  assert.ok(p.win&&indices.every(j=>used.has(j)),l.name+' required orb phrase');
  const noOrb={...l,objects:l.objects.filter(o=>o.phrase!=='verified-orb'),practiceStarts:null},q=fresh(noOrb);
  for(const h of actions){input(q,h);if(q.dead||q.win)break}
  assert.ok(q.dead&&!q.win,l.name+' phrase needs activation on certified route');orbCourses++;
 }
 assert.ok(l.objects.every((o,j)=>!j||o.x>=l.objects[j-1].x),'sorted objects');
 assert.ok(l.objects.some(o=>o.type==='block'&&o.y+o.h<372),'elevated platform');
 assert.ok(l.objects.filter(o=>o.type==='block'||o.type==='hazard').length>l.objects.filter(o=>o.type==='spike').length,'structures dominate');
 for(let delay=0;delay<=v.lag;delay++){
  const p=fresh(l);
  for(let j=0;j<actions.length&&!p.dead&&!p.win;j++)input(p,j>=delay?actions[j-delay]:false);
  assert.ok(p.win,l.name+' failed delay '+delay+' at '+p.x);assert.equal(p.portalIndex,l.portals.length);runs++;
 }
 for(const x of l.checkpoints.slice(1)){
  const checkpoint=v.practiceStarts[x];assert.ok(checkpoint,l.name+' missing practice snapshot');
  const p=fresh(l,x);
  for(let j=checkpoint.tick;j<actions.length&&!p.dead&&!p.win;j++)input(p,actions[j]);
  assert.ok(p.win,l.name+' failed checkpoint '+x+' at '+p.x);starts++;
 }
}
assert.ok(orbCourses>=12,'certified orb courses retained');
console.log('Verified orb courses: '+orbCourses);
console.log('Verified '+runs+' complete campaign runs and '+starts+' practice checkpoint restarts.');

const {GRID,customLevel,validDraft}=ctx.PulseCircuit;
let d=GRID.blankDraft(0);
assert.equal(d.v,2);assert.equal(GRID.columns(d),96);assert.ok(validDraft(d));
for(const [col,row,code] of [[10,0,'2'],[10,1,'3'],[10,5,'1'],[11,7,'Q'],[12,3,'J'],[13,0,'4'],[14,6,'8'],[14,5,'F'],[15,2,'N'],[16,1,'S'],[17,8,'L'],[18,3,'R']])d=GRID.paintCell(d,col,row,code);
const l=customLevel(d);
assert.equal(l.objects.filter(o=>Math.floor(o.x/32)===10).length,3);
assert.equal(l.objects.find(o=>o.type==='saw').y,372-8*32);
assert.equal(l.objects.find(o=>o.type==='orb').strength,900);
assert.equal(l.objects.find(o=>o.type==='pad').strength,650);
assert.equal(l.objects.find(o=>o.style==='platform').h,9);
assert.equal(l.portals[1].mode,'ship');assert.equal(l.portals[1].speedTier,2);
assert.equal(l.gaps[0].x,13*32);
assert.equal(GRID.paintCell(d,7,0,'2'),d);assert.equal(GRID.paintCell(d,10,5,'4'),d);
const erased=GRID.paintCell(d,10,1,'0');assert.equal(GRID.codeAt(erased,10,1),'0');assert.equal(GRID.codeAt(erased,10,0),'2');
const moved=GRID.paintCell(d,14,9,'9');assert.equal(GRID.codeAt(moved,14,6),'0');assert.equal(customLevel(moved).portals[1].mode,'wave');
assert.ok(!validDraft({...d,tiles:d.tiles+'0'}));
const legacy={v:1,title:0,theme:0,speed:1,bpm:120,tiles:'0'.repeat(8)+'3H7JIML6'+'0'.repeat(32)};
assert.ok(validDraft(legacy));assert.ok(validDraft(GRID.migrateDraft(legacy)));assert.equal(customLevel(legacy).end,customLevel(GRID.migrateDraft(legacy)).end);
for(const page of GRID.TOOL_PAGES)for(const [code] of page){if(code==='0'||code==='4'||'89ABCDEFGhijklmnopx|'.includes(code))continue;assert.ok(GRID.gridObject(code,0,0),code)}
const floorPad=GRID.paintCell(GRID.blankDraft(0),8,0,'T'),padLevel=customLevel(floorPad),padPlayer=fresh(padLevel,8*32-24);
for(let i=0;i<40&&!padPlayer.dead;i++)step(padPlayer,false,STEP);assert.ok(padPlayer.pad>=0,'grid power pad activates');
const platformDraft=GRID.paintCell(GRID.paintCell(GRID.blankDraft(0),8,0,'2'),8,1,'5'),platformLevel=customLevel(platformDraft),platformPlayer=fresh(platformLevel,8*32);platformPlayer.y=372-32-32;platformPlayer.support=340;platformPlayer.on=true;
step(platformPlayer,false,STEP);assert.ok(platformPlayer.vy<0,'elevated pad activates');
for(const code of ['1','L','W','X','M','Q','H']){const hazard=customLevel(GRID.paintCell(GRID.blankDraft(0),8,0,code)),p=fresh(hazard,8*32-25);for(let i=0;i<60&&!p.dead;i++)step(p,false,STEP);assert.ok(p.dead,'hazard '+code+' collision')}
const decorative=customLevel(GRID.paintCell(GRID.blankDraft(0),8,0,'R')),dp=fresh(decorative,8*32-25);for(let i=0;i<60;i++)step(dp,false,STEP);assert.ok(!dp.dead,'decoration non-solid');
console.log('Grid editor geometry, migration, portals, pads and hazards passed.');

 // Surface contacts, lift-off, real hazards and transparent sprite corners.
 function flightFixture(mode,objects=[],gaps=[]){
  const level={rev:2,speed:300,portals:[{x:0,mode,speed:300,reset:true}],objects,gaps,end:100000};
  return fresh(level);
 }
 for(const mode of ['ship','wave','ufo']){
  let p=flightFixture(mode);p.y=339;p.vy=200;
  for(let i=0;i<120;i++)step(p,false,STEP);
  assert.ok(!p.dead,mode+' safe floor');assert.equal(p.y,340);assert.equal(p.vy,0);
  for(let i=0;i<12;i++)step(p,true,STEP);
  assert.ok(!p.dead&&p.y<340,mode+' lift off');
  p=flightFixture(mode);p.y=55;p.vy=-250;
  step(p,mode!=='ufo',STEP);for(let i=0;i<3;i++)step(p,mode!=='ufo',STEP);
  assert.ok(!p.dead,mode+' safe ceiling');assert.ok(p.y>=54);
  p=flightFixture(mode,[{type:'block',x:0,w:200,h:32,y:300}]);p.y=267;p.vy=200;
  for(let i=0;i<20;i++)step(p,false,STEP);
  assert.ok(!p.dead,mode+' safe block top');assert.equal(p.y,268);
  p=flightFixture(mode,[{type:'hazard',x:0,w:200,h:30,y:342}]);p.y=340;p.vy=100;
  step(p,false,STEP);assert.ok(p.dead,mode+' hazard still kills');
  p=flightFixture(mode,[{type:'spike',direction:'up',x:0,w:32,h:30,y:342}]);p.y=340;
  step(p,false,STEP);assert.ok(p.dead,mode+' spike still kills');
  p=flightFixture(mode,[],[{x:-100,w:1000}]);p.y=340;p.vy=200;
  step(p,false,STEP);assert.ok(p.dead,mode+' gap still lethal below floor');
 }
 let wave=flightFixture('wave',[{type:'hazard',x:0,w:200,h:7,y:194}]);wave.y=194;
 step(wave,false,STEP);assert.ok(!wave.dead,'wave transparent corner is not a hit');
 console.log('Flight surfaces, mode-specific hitboxes and hazards passed.');

const ballDraft=GRID.paintCell(GRID.blankDraft(0),12,5,'h');
assert.ok(validDraft(ballDraft));assert.equal(customLevel(ballDraft).portals[1].mode,'ball');
const ballLevel={rev:2,speed:300,portals:[{x:0,mode:'ball',speed:300,reset:true}],objects:[],gaps:[],end:10000};
const ballPlayer=fresh(ballLevel);
step(ballPlayer,true,STEP);for(let i=0;i<150;i++)step(ballPlayer,true,STEP);
assert.ok(!ballPlayer.dead&&ballPlayer.on);assert.equal(ballPlayer.gravity,-1);assert.equal(ballPlayer.y,54);
step(ballPlayer,false,STEP);step(ballPlayer,true,STEP);for(let i=0;i<150;i++)step(ballPlayer,false,STEP);
assert.ok(!ballPlayer.dead&&ballPlayer.on);assert.equal(ballPlayer.gravity,1);assert.equal(ballPlayer.y,340);
console.log('Ball mode: editor portal, gravity switch, held input and surface contact passed.');

const spiderDraft=GRID.paintCell(GRID.blankDraft(0),12,5,'i');
assert.ok(validDraft(spiderDraft));assert.equal(customLevel(spiderDraft).portals[1].mode,'spider');
assert.ok(GRID.TOOL_PAGES.every(page=>page.length<=10));
const spiderFixture=(objects=[],gaps=[])=>fresh({rev:2,speed:300,portals:[{x:0,mode:'spider',speed:300,reset:true}],objects,gaps,end:10000});
let spiderPlayer=spiderFixture();step(spiderPlayer,true,STEP);
assert.equal(spiderPlayer.y,54);assert.equal(spiderPlayer.gravity,-1);assert.ok(spiderPlayer.on&&!spiderPlayer.dead);
for(let i=0;i<40;i++)step(spiderPlayer,true,STEP);assert.equal(spiderPlayer.y,54);
step(spiderPlayer,false,STEP);step(spiderPlayer,true,STEP);assert.equal(spiderPlayer.y,340);assert.ok(!spiderPlayer.dead);
spiderPlayer=spiderFixture([{type:'block',x:0,y:140,w:100,h:32}]);step(spiderPlayer,true,STEP);assert.equal(spiderPlayer.y,172);assert.ok(!spiderPlayer.dead);
spiderPlayer=spiderFixture([{type:'hazard',x:0,y:54,w:100,h:30}]);step(spiderPlayer,true,STEP);assert.ok(spiderPlayer.dead);
spiderPlayer=spiderFixture([{type:'hazard',x:0,y:160,w:100,h:32,vertices:[[0,0],[100,0],[100,32],[0,32]]}]);step(spiderPlayer,true,STEP);assert.ok(!spiderPlayer.dead);assert.equal(spiderPlayer.y,54);
spiderPlayer=spiderFixture([], [{x:-100,w:1000}]);spiderPlayer.y=54;spiderPlayer.gravity=-1;spiderPlayer.on=true;step(spiderPlayer,true,STEP);assert.ok(spiderPlayer.dead);
console.log('Spider: instant surfaces, nearest block, held input, target collision, missing floor and teleport sweep passed.');

const swingDraft=GRID.paintCell(GRID.blankDraft(0),12,5,'j');
assert.ok(validDraft(swingDraft));assert.equal(customLevel(swingDraft).portals[1].mode,'swing');
const swingPlayer=fresh({rev:2,speed:300,portals:[{x:0,mode:'swing',speed:300,reset:true}],objects:[],gaps:[],end:10000});
step(swingPlayer,true,STEP);assert.equal(swingPlayer.gravity,-1);assert.ok(swingPlayer.vy<0);
for(let i=0;i<20;i++)step(swingPlayer,true,STEP);assert.equal(swingPlayer.gravity,-1);
step(swingPlayer,false,STEP);step(swingPlayer,true,STEP);assert.equal(swingPlayer.gravity,1);assert.ok(swingPlayer.vy<0);
for(let i=0;i<300;i++)step(swingPlayer,false,STEP);assert.equal(swingPlayer.y,340);assert.ok(!swingPlayer.dead);
step(swingPlayer,true,STEP);for(let i=0;i<350;i++)step(swingPlayer,false,STEP);assert.equal(swingPlayer.y,54);assert.ok(!swingPlayer.dead);
console.log('Swing: airborne gravity reversal, momentum, held input and safe surfaces passed.');

const dualDraft=GRID.paintCell(GRID.blankDraft(0),12,5,'k');
assert.ok(validDraft(dualDraft));assert.equal(customLevel(dualDraft).portals[1].mode,'dual');
const dualFixture=(objects=[])=>fresh({rev:2,speed:300,portals:[{x:0,mode:'dual',speed:300,reset:true}],objects,gaps:[],end:10000});
let dualPlayer=dualFixture(),dualSnapshot=dualPlayer.dual;
step(dualPlayer,true,STEP);assert.ok(dualPlayer.y<106&&dualPlayer.dual.y<250);assert.equal(dualSnapshot.y,250);
dualPlayer=dualFixture([{type:'hazard',x:0,y:250,w:100,h:32}]);step(dualPlayer,false,STEP);assert.ok(dualPlayer.dead&&dualPlayer.dual.dead);
dualPlayer=dualFixture([{type:'hazard',x:0,y:106,w:100,h:32}]);step(dualPlayer,false,STEP);assert.ok(dualPlayer.dead&&!dualPlayer.dual.dead);
console.log('Dual Ship: independent body collisions, shared input and immutable secondary snapshots passed.');

const dualWaveDraft=GRID.paintCell(GRID.blankDraft(0),12,5,'l');
assert.ok(validDraft(dualWaveDraft));assert.equal(customLevel(dualWaveDraft).portals[1].mode,'dualWave');
const dualWaveFixture=(objects=[])=>fresh({rev:2,speed:300,portals:[{x:0,mode:'dualWave',speed:300,reset:true}],objects,gaps:[],end:10000});
let dualWavePlayer=dualWaveFixture(),dualWaveSnapshot=dualWavePlayer.dual;
step(dualWavePlayer,true,STEP);
assert.equal(dualWavePlayer.dual.mode,'wave');assert.equal(dualWavePlayer.dual.vy,-255);
assert.ok(Math.abs(dualWavePlayer.vy+850/240)<1e-8);
assert.equal(dualWaveSnapshot.y,250);assert.ok(!dualWavePlayer.dead);
dualWavePlayer=dualWaveFixture([{type:'hazard',x:0,y:250,w:100,h:32}]);step(dualWavePlayer,false,STEP);assert.ok(dualWavePlayer.dead&&dualWavePlayer.dual.dead);
dualWavePlayer=dualWaveFixture([{type:'hazard',x:0,y:106,w:100,h:32}]);step(dualWavePlayer,false,STEP);assert.ok(dualWavePlayer.dead&&!dualWavePlayer.dual.dead);
console.log('Asymmetric Dual: independent Ship and Wave movement, editor portal and both hitboxes passed.');

let gravityDraft=GRID.paintCell(GRID.blankDraft(0),12,4,'m');
gravityDraft=GRID.paintCell(gravityDraft,12,5,'E');
gravityDraft=GRID.paintCell(gravityDraft,30,4,'n');
assert.ok(validDraft(gravityDraft));
const gravityLevel=customLevel(gravityDraft);
assert.equal(gravityLevel.portals[1].gravity,-1);assert.equal(gravityLevel.portals[1].reset,false);
assert.equal(gravityLevel.portals[2].gravity,1);
for(const mode of ['cube','robot']){
 const level={rev:2,speed:300,portals:[{x:0,mode,speed:300,reset:true},{x:120,mode,speed:300,reset:false,gravity:-1},{x:420,mode,speed:300,reset:false,gravity:1}],objects:[],gaps:[],end:2000};
 const p=fresh(level);for(let i=0;i<100;i++)step(p,false,STEP);assert.equal(p.gravity,-1);assert.ok(p.y<340&&p.y>330);
 while(p.x<350)step(p,false,STEP);assert.ok(p.on);assert.equal(p.y,54);
 step(p,true,STEP);assert.ok(p.vy>0&&p.y>54);
 while(p.x<750)step(p,false,STEP);assert.ok(!p.dead);assert.equal(p.y,340);assert.equal(p.gravity,1);
}
console.log('Gravity portals: Cube and Robot, momentum-preserving flip, ceiling jump, restoration and editor passed.');

let miniDraft=GRID.paintCell(GRID.blankDraft(0),12,4,'o');
miniDraft=GRID.paintCell(miniDraft,12,5,'E');
miniDraft=GRID.paintCell(miniDraft,12,6,'m');
miniDraft=GRID.paintCell(miniDraft,30,4,'p');
assert.ok(validDraft(miniDraft));
const miniLevel=customLevel(miniDraft);
assert.equal(miniLevel.portals[1].size,20);assert.equal(miniLevel.portals[1].gravity,-1);assert.equal(miniLevel.portals[1].reset,false);
assert.equal(miniLevel.portals[2].size,32);
assert.ok(miniLevel.sections.some(s=>s.size===20));
const miniReplacement=GRID.paintCell(miniDraft,12,7,'p');
assert.equal(GRID.codeAt(miniReplacement,12,4),'0');
const miniFixture={rev:2,speed:300,portals:[{x:0,mode:'cube',speed:300,reset:true},{x:120,mode:'cube',speed:300,reset:false,size:20},{x:420,mode:'cube',speed:300,reset:false,size:32}],objects:[],gaps:[],end:2000};
const miniPlayer=fresh(miniFixture);while(miniPlayer.x<130)step(miniPlayer,false,STEP);assert.equal(miniPlayer.size,20);assert.equal(miniPlayer.y,352);assert.ok(miniPlayer.on);
while(miniPlayer.x<430)step(miniPlayer,false,STEP);assert.equal(miniPlayer.size,32);assert.equal(miniPlayer.y,340);assert.ok(miniPlayer.on);
for(const size of [20,32]){
 const player=fresh({rev:2,speed:300,portals:[{x:0,mode:'cube',speed:300,reset:true,size}],objects:[{type:'hazard',x:0,y:330,w:100,h:15}],gaps:[],end:2000});
 step(player,false,STEP);assert.equal(player.dead,size===32);
}
console.log('Mini portals: body size, collision clearance, floor anchors and editor coexistence passed.');

for(const code of ['q','r','s','t']){
 const draft=GRID.paintCell(GRID.blankDraft(0),12,9,code);assert.ok(validDraft(draft));assert.ok(customLevel(draft).objects.some(o=>o.effect||o.mount));
}
const specialFixture=(objects,gravity=1)=>({rev:2,speed:300,portals:[{x:0,mode:'cube',speed:300,reset:true,gravity}],objects,gaps:[],end:2000});
let specialPlayer=fresh(specialFixture([{type:'orb',x:5,y:345,w:22,h:22,effect:'gravity',strength:180}]));
step(specialPlayer,true,STEP);assert.equal(specialPlayer.gravity,-1);assert.equal(specialPlayer.orb,0);assert.ok(specialPlayer.vy<0);
for(let i=0;i<100;i++)step(specialPlayer,true,STEP);assert.equal(specialPlayer.gravity,-1);assert.ok(!specialPlayer.dead);
specialPlayer=fresh(specialFixture([{type:'orb',x:5,y:210,w:22,h:22,effect:'reverse',strength:520}]));
specialPlayer.y=205;specialPlayer.on=false;specialPlayer.vy=-200;step(specialPlayer,true,STEP);assert.ok(specialPlayer.vy>500);assert.equal(specialPlayer.orb,0);
specialPlayer=fresh(specialFixture([{type:'pad',x:0,y:364,w:32,h:8,effect:'gravity',strength:250},{type:'pad',x:40,y:54,w:200,h:8,mount:'ceiling',effect:'gravity',strength:250}]));
step(specialPlayer,false,STEP);assert.equal(specialPlayer.gravity,-1);assert.equal(specialPlayer.pad,0);
for(let i=0;i<200&&specialPlayer.pad!==1&&!specialPlayer.dead;i++)step(specialPlayer,false,STEP);assert.equal(specialPlayer.gravity,1);assert.equal(specialPlayer.pad,1);assert.ok(!specialPlayer.dead);
specialPlayer=fresh(specialFixture([{type:'pad',x:0,y:54,w:100,h:8,mount:'ceiling',strength:850}],-1));specialPlayer.y=54;specialPlayer.on=true;specialPlayer.support=54;specialPlayer.vy=0;
step(specialPlayer,false,STEP);assert.equal(specialPlayer.pad,0);assert.equal(specialPlayer.vy,850);assert.ok(!specialPlayer.on);
console.log('Special interactions: gravity orb, reverse orb, paired gravity pads, ceiling pad and editor passed.');

const dashDraft=GRID.paintCell(GRID.blankDraft(0),12,5,'u');
assert.ok(validDraft(dashDraft));assert.equal(customLevel(dashDraft).objects.find(o=>o.effect==='dash').type,'orb');
assert.ok(GRID.TOOL_PAGES.every(page=>page.length<=10));
const dashOrb={type:'orb',x:5,y:210,w:22,h:22,effect:'dash',strength:0};
for(const mode of ['cube','robot']){
 const fixture=objects=>fresh({rev:2,speed:300,portals:[{x:0,mode,speed:300,reset:true}],objects,gaps:[],end:2000});
 let p=fixture([dashOrb]);p.y=205;p.on=false;p.vy=-200;step(p,true,STEP);
 assert.ok(p.dash>0);assert.equal(p.y,205);assert.equal(p.vy,0);assert.equal(p.orb,0);
 for(let i=0;i<60;i++)step(p,true,STEP);assert.equal(p.y,205);assert.ok(!p.dead&&p.dash>0);
 step(p,false,STEP);assert.ok(!p.dash&&p.y>205&&p.vy>0);
 p=fixture([dashOrb]);p.y=205;p.on=false;for(let i=0;i<180;i++)step(p,true,STEP);assert.ok(!p.dash&&p.y>205);assert.equal(p.orb,0);
 p=fixture([dashOrb,{type:'hazard',x:55,y:200,w:32,h:48}]);p.y=205;p.on=false;for(let i=0;i<60&&!p.dead;i++)step(p,true,STEP);assert.ok(p.dead);
}
console.log('Dash Orb: activation, hold, release, duration cap, collision and editor passed.');

for(const [code,effect] of [['v','gravityDash'],['w','teleport']]){
 const draft=GRID.paintCell(GRID.blankDraft(0),12,5,code);
 assert.ok(validDraft(draft));assert.equal(customLevel(draft).objects.find(o=>o.effect===effect).type,'orb');
}
for(const mode of ['cube','robot'])for(const size of [20,32]){
 const fixture=(effect,objects=[],gravity=1,gaps=[])=>fresh({rev:2,speed:300,portals:[{x:0,mode,speed:300,reset:true,size,gravity}],objects:[{type:'orb',x:5,y:210,w:22,h:22,effect,strength:0},...objects].sort((a,b)=>a.x-b.x),gaps,end:2000});
 function air(p){p.y=205;p.on=false;p.vy=0;return p}
 let p=air(fixture('gravityDash'));step(p,true,STEP);
 assert.equal(p.gravity,-1);assert.ok(p.dash>0);assert.equal(p.y,205);assert.equal(p.orb,0);
 for(let i=0;i<30;i++)step(p,true,STEP);
 assert.equal(p.y,205);assert.ok(!p.dead);
 step(p,false,STEP);assert.ok(!p.dash&&p.y<205&&p.vy<0);
 p=air(fixture('gravityDash',[], -1));step(p,true,STEP);assert.equal(p.gravity,1);step(p,false,STEP);assert.ok(p.vy>0);
 p=air(fixture('teleport'));step(p,true,STEP);assert.ok(p.on&&!p.dead);assert.equal(p.y,54);assert.equal(p.gravity,-1);
 p=air(fixture('teleport',[], -1));step(p,true,STEP);assert.equal(p.y,372-size);assert.ok(p.on&&!p.dead);assert.equal(p.gravity,1);
 p=air(fixture('teleport',[{type:'block',x:5,y:100,w:80,h:32}]));step(p,true,STEP);assert.equal(p.y,132);assert.ok(!p.dead);
 p=air(fixture('teleport',[{type:'hazard',x:5,y:54,w:80,h:32}]));step(p,true,STEP);assert.ok(p.dead);
 p=air(fixture('teleport',[], -1,[{x:0,w:100}]));step(p,true,STEP);assert.ok(p.dead);
 p=air(fixture('teleport',[{type:'hazard',x:5,y:130,w:80,h:32,vertices:[[0,0],[80,0],[80,32],[0,32]]}]));step(p,true,STEP);assert.ok(!p.dead&&p.y===54,'teleport must not sweep the intervening space');
}
console.log('Gravity Dash and Teleport Orbs: both sizes, Cube/Robot, opposite gravity, target collision, missing floor, nearest solid and editor passed.');

let tpDraft=GRID.paintCell(GRID.blankDraft(0),12,5,'x');
assert.ok(validDraft(tpDraft));
assert.equal(customLevel(tpDraft).portals[1].teleportY,196);
tpDraft=GRID.paintCell(tpDraft,12,8,'x');
assert.equal(GRID.codeAt(tpDraft,12,5),'0');
assert.equal(customLevel(tpDraft).portals[1].teleportY,100);
tpDraft=GRID.paintCell(tpDraft,12,2,'F');
assert.equal(customLevel(tpDraft).portals[1].speedTier,2);
assert.equal(customLevel(tpDraft).portals[1].teleportY,100);
function tpFixture(mode,target,objects=[],size=32){
 return {rev:2,speed:300,portals:[{x:0,mode,speed:300,reset:true,size},{x:1,mode,speed:300,reset:false,teleportY:target}],objects,gaps:[],end:2000};
}
for(const mode of ['cube','robot','ship','wave','ufo','ball','spider','swing']){
 const p=fresh(tpFixture(mode,180));p.vy=220;step(p,true,STEP);
 assert.equal(p.x,1.25);assert.equal(p.y,164);assert.equal(p.vy,0);assert.equal(p.portalIndex,2);assert.ok(!p.dead);assert.equal(p.mode,mode);
 step(p,false,STEP);assert.equal(p.portalIndex,2);
}
for(const size of [20,32]){
 const p=fresh(tpFixture('cube',68,[],size));step(p,false,STEP);assert.equal(p.y,Math.max(54,68-size/2));assert.ok(!p.dead);
}
let tp=fresh(tpFixture('cube',180,[{type:'hazard',x:0,y:160,w:80,h:40}]));step(tp,false,STEP);assert.ok(tp.dead);
tp=fresh(tpFixture('cube',180,[{type:'hazard',x:0,y:240,w:80,h:40,vertices:[[0,0],[80,0],[80,40],[0,40]]}]));step(tp,false,STEP);assert.ok(!tp.dead&&tp.y===164);
tp=fresh(tpFixture('dual',140));const oldSecond=tp.dual;step(tp,true,STEP);assert.equal(tp.y,124);assert.equal(tp.dual.y,268);assert.equal(oldSecond.y,250);assert.ok(!tp.dead);
tp=fresh(tpFixture('dualWave',330));step(tp,false,STEP);assert.ok(tp.dead,'dual target outside the playfield must fail');
console.log('Teleport portals: eight modes, dual offsets, size, target collision, no sweep, one-shot activation and editor passed.');

const {motionPosition,movingHit}=ctx.PulseCampaign;
const movingSaw={type:'saw',x:200,y:200,w:32,h:32,motion:{dx:64,dy:-64,period:2,ease:'linear'}};
assert.equal(motionPosition(movingSaw,0).x,200);
assert.equal(motionPosition(movingSaw,.5).x,232);
assert.equal(motionPosition(movingSaw,1).y,136);
assert.equal(motionPosition(movingSaw,2).x,200);
assert.equal(movingSaw.x,200);
const triggered={...movingSaw,motion:{dx:64,period:2,startTime:3,once:true,ease:'linear'}};
assert.equal(motionPosition(triggered,2).x,200);
assert.equal(motionPosition(triggered,4).x,232);
assert.equal(motionPosition(triggered,8).x,264);
assert.throws(()=>motionPosition({...movingSaw,motion:{period:0}},1),/Invalid motion/);
for(const code of ['y','z']){
 const draft=GRID.paintCell(GRID.blankDraft(0),12,5,code),l=customLevel(draft);
 assert.ok(validDraft(draft));assert.equal(l.movingHazards.length,1);assert.equal(l.objects.length,0);
 assert.ok(l.movingHazards[0].motion);
}
for(const type of ['hazard','saw','spike']){
 const o={type,x:0,y:100,w:32,h:32},old={...o,x:-40},next={...o,x:50};
 assert.ok(movingHit(o,old,next,0,20,105,125,0,0,false),type+' swept contact');
 assert.ok(!movingHit(o,old,next,0,20,105,125,0,0,true),type+' teleport target only');
 assert.ok(!movingHit(o,old,next,0,20,220,240,0,0,false),type+' distant');
}
function motionFixture(o){return {rev:2,speed:300,portals:[{x:0,mode:'cube',speed:300,reset:true}],objects:[],movingHazards:[o],gaps:[],end:2000}}
let mover={type:'hazard',x:50,y:300,w:32,h:32,motion:{dx:-64,dy:32,period:.5,ease:'linear'}};
let mp=fresh(motionFixture(mover));for(let i=0;i<60&&!mp.dead;i++)step(mp,false,STEP);assert.ok(mp.dead);
let safe=fresh(motionFixture({...mover,y:100,motion:{dx:-64,dy:0,period:.5,ease:'linear'}}));for(let i=0;i<100;i++)step(safe,false,STEP);assert.ok(!safe.dead);
const snapshot={...safe},replayed={...snapshot};
for(let i=0;i<60;i++){step(safe,false,STEP);step(replayed,false,STEP)}
assert.equal(safe.level,replayed.level);dataEqual(safe,replayed);
console.log('Moving hazards: editor, deterministic clock, triggered one-shot, swept circle/polygon, target-only teleport and runtime passed.');

const lift={type:'block',x:0,y:300,w:400,h:12,motion:{dy:-64,period:2,ease:'linear'}};
const liftLevel=(mode='cube',gravity=1,platform=lift,objects=[])=>({rev:2,speed:300,portals:[{x:0,mode,speed:300,reset:true,gravity}],objects,movingPlatforms:[platform],gaps:[],end:2000});
for(const mode of ['cube','robot','ball','spider','ship','wave','ufo','swing']){
 const p=fresh(liftLevel(mode));p.y=268;p.on=true;p.support=300;p.vy=0;
 step(p,false,STEP);assert.ok(!p.dead,mode+' lift contact');assert.ok(Math.abs(p.y+32-motionPosition(lift,p.musicTime).y)<.01,mode+' lands on moving lift');
}
for(const mode of ['cube','robot']){
 const p=fresh(liftLevel(mode));p.y=268;p.on=true;p.support=300;
 for(let i=0;i<100;i++){step(p,false,STEP);assert.ok(!p.dead&&p.on);assert.ok(Math.abs(p.y+32-motionPosition(lift,p.musicTime).y)<.01)}
 step(p,true,STEP);assert.ok(!p.on&&p.vy<0&&!p.dead);
 const down={...lift,y:220,motion:{dy:64,period:2,ease:'linear'}},q=fresh(liftLevel(mode,1,down));q.y=188;q.on=true;q.support=220;
 for(let i=0;i<100;i++){step(q,false,STEP);assert.ok(!q.dead&&q.on);assert.ok(Math.abs(q.y+32-motionPosition(down,q.musicTime).y)<.01)}
 const inv=fresh(liftLevel(mode,-1,down));inv.y=232;inv.on=true;inv.support=232;
 for(let i=0;i<100;i++){step(inv,false,STEP);assert.ok(!inv.dead&&inv.on);assert.ok(Math.abs(inv.y-motionPosition(down,inv.musicTime).y-12)<.01)}
}
let side=fresh(liftLevel('cube',1,{...lift,x:10,y:340,w:48,motion:{dy:0}}));step(side,false,STEP);assert.ok(side.dead);
const group={...lift,motion:{dy:-64,period:2,ease:'linear',group:2,startTime:.5}};
const triggerLevel={motionTriggers:[{group:2,time:1},{group:2,time:3},{group:3,time:0}]};
assert.equal(motionPosition(group,1.4,triggerLevel).y,300);
assert.equal(motionPosition(group,2,triggerLevel).y,268);
assert.equal(motionPosition(group,10,{motionTriggers:[]}).y,300);
let liftDraft=GRID.paintCell(GRID.blankDraft(0),16,2,'-');
assert.ok(validDraft(liftDraft));assert.equal(customLevel(liftDraft).movingPlatforms.length,1);
liftDraft=GRID.paintCell(liftDraft,12,4,'+');
liftDraft=GRID.paintCell(liftDraft,8,2,'F');
const liftCustom=customLevel(liftDraft);
assert.ok(validDraft(liftDraft));assert.equal(liftCustom.motionTriggers.length,1);
assert.equal(liftCustom.movingPlatforms[0].motion.group,'editor');
assert.ok(Math.abs(liftCustom.motionTriggers[0].time-(8*32/ctx.PulseCircuit.PHYSICS.SPEEDS[1]+4*32/ctx.PulseCircuit.PHYSICS.SPEEDS[2]))<1e-8);
console.log('Moving platforms: all single modes, normal/inverted support, riding, jumping, side collision, group activation and editor passed.');

const {visualState}=ctx.PulseCampaign;
const decoration={type:'deco',visualGroup:7,x:0,y:100,w:32,h:32};
const visualLevel={visualTriggers:[
 {group:7,time:1,property:'rotation',value:180,duration:2,ease:'linear'},
 {group:7,time:2,property:'rotation',value:0,duration:2,ease:'linear'},
 {group:7,time:1,property:'scale',value:2,duration:2},
 {group:7,time:1,property:'color',value:'#ffffff',duration:2,ease:'linear'},
 {group:7,time:1,property:'opacity',value:0,duration:2,ease:'linear'},
 {group:8,time:0,property:'scale',value:3},
 {group:7,time:0,property:'scale',value:100}
]};
dataEqual(visualState(decoration,0,visualLevel,'#000000'),{rotation:0,scale:1,opacity:1,color:'#000000'});
dataEqual(visualState(decoration,2,visualLevel,'#000000'),{rotation:90,scale:1.5,opacity:.5,color:'#808080'});
dataEqual(visualState(decoration,3,visualLevel,'#000000'),{rotation:45,scale:2,opacity:0,color:'#ffffff'});
assert.equal(visualState(decoration,4,visualLevel).rotation,0);
dataEqual(visualState({...decoration,type:'hazard'},3,visualLevel),{rotation:0,scale:1,opacity:1,color:'#ffffff'});
assert.equal(decoration.x,0);assert.equal(decoration.w,32);
let vd=GRID.paintCell(GRID.blankDraft(0),16,5,'R');
for(const [i,code] of ['!','?',':','~'].entries())vd=GRID.paintCell(vd,8+i,3,code);
assert.ok(validDraft(vd));const vl=customLevel(vd);
assert.equal(vl.visualTriggers.length,4);assert.equal(vl.objects.length,1);assert.equal(vl.objects[0].visualGroup,'editor-deco');
assert.equal(visualState(vl.objects[0],100,vl).rotation,180);assert.equal(visualState(vl.objects[0],100,vl).scale,1.6);assert.equal(visualState(vl.objects[0],100,vl).opacity,.15);
let vp=fresh(vl);for(let i=0;i<240&&!vp.dead;i++)step(vp,false,STEP);assert.ok(!vp.dead);
console.log('Visual triggers: rotation, scale, color, alpha, overlapping transitions, group isolation, editor and non-solid decoration passed.');

const {rampSurface,rampCeiling,polygonHit}=ctx.PulseCampaign;
const geometryCodes=['@','#','%','&','*','=',',',';'];
for(const code of geometryCodes){
 const draft=GRID.paintCell(GRID.blankDraft(0),12,5,code),l=customLevel(draft),o=l.objects[0];
 assert.ok(validDraft(draft));assert.ok(o.vertices.length>=3&&o.vertices.every(([x,y])=>x>=0&&x<=o.w&&y>=0&&y<=o.h));
 assert.equal(o.type,',;'.includes(code)?'hazard':'ramp');
}
const asc=GRID.gridObject('@',128,0),desc=GRID.gridObject('#',224,0);
assert.equal(rampSurface(asc,128,144),356);
assert.equal(rampSurface(desc,224,240),340);
const cRamp=GRID.gridObject('*',128,9);
assert.equal(cRamp.y,54);assert.equal(rampCeiling(cRamp,128,144),70);
function shapeLevel(mode,gravity,objects){return {rev:2,speed:300,portals:[{x:0,mode,speed:300,reset:true,gravity}],objects,gaps:[],end:2000}}
for(const mode of ['cube','robot']){
 for(const [a,b,h] of [['@','#',32],['%','&',16]]){
  const block={type:'block',x:160,y:372-h,w:64,h};
  const p=fresh(shapeLevel(mode,1,[GRID.gridObject(a,128,0),block,GRID.gridObject(b,224,0)]));
  let height=0,contacts=0;while(p.x<320&&!p.dead){step(p,false,STEP);height=Math.max(height,340-p.y);if(p.rampSupport)contacts++}
  assert.ok(!p.dead,mode+' '+a+' '+p.x+' '+p.y);assert.ok(height>=h-.01&&contacts>20);assert.equal(p.y,340);
 }
 const ceiling={type:'block',x:160,y:54,w:64,h:32},q=fresh(shapeLevel(mode,-1,[GRID.gridObject('*',128,9),ceiling,GRID.gridObject('=',224,9)]));
 q.y=54;q.on=true;q.support=54;
 let highest=0,contacts=0;while(q.x<320&&!q.dead){step(q,false,STEP);highest=Math.max(highest,q.y);if(q.rampSupport)contacts++}
 assert.ok(!q.dead,mode+' ceiling '+q.x+' '+q.y);assert.ok(highest>=86-.01&&contacts>20);assert.equal(q.y,54);
}
for(const code of [',',';']){
 const o=GRID.gridObject(code,128,0),p=fresh(shapeLevel('cube',1,[o]));
 while(p.x<200&&!p.dead)step(p,false,STEP);assert.ok(p.dead,code+' solid triangle');
 assert.ok(!polygonHit(o,128,132,340,344)||code===';');
}
console.log('Shape palette: eight shapes, steep and shallow ground ramps, mirrored ceiling ramps, real polygon hazards and editor passed.');

const modes=ctx.PulseCampaign.individualModes;
function mixedLevel(a,b,objects=[],portals=[]){return {rev:2,speed:300,portals:[{x:0,mode:'dualCustom',dualModes:[a,b],speed:300,reset:true},...portals],objects,gaps:[],end:2000}}
let testedPairs=0;
for(const a of modes)for(const b of modes){
 const l=mixedLevel(a,b),p=fresh(l),old=p.dual;
 assert.equal(p.primaryMode,a);assert.equal(p.dual.mode,b);
 const solo=(body,mode)=>{const level={...l,portals:[]};const q={...body,mode,level,portalIndex:0};delete q.dual;delete q.primaryMode;return q};
 const q=solo(p,a),s=solo(p.dual,b);
 for(let i=0;i<12;i++){
  const held=i>=2&&i<7;
  step(p,held,STEP);step(q,held,STEP);step(s,held,STEP);
  assert.equal(p.y,q.y,a+'/'+b+' primary y');assert.equal(p.vy,q.vy);assert.equal(p.dual.y,s.y,a+'/'+b+' partner y');assert.equal(p.dual.vy,s.vy);
  assert.ok(!p.dead,a+'/'+b+' died');
 }
 assert.equal(old.x,0);testedPairs++;
}
assert.equal(testedPairs,64);
for(const [a,b] of [['cube','ship'],['ship','cube'],['robot','wave'],['ball','spider']]){
 const initial=fresh(mixedLevel(a,b));
 for(const hitSecond of [false,true]){
  const y=hitSecond?initial.dual.y:initial.y;
  const p=fresh(mixedLevel(a,b,[{type:'hazard',x:0,y,w:100,h:32}]));
  step(p,false,STEP);assert.ok(p.dead);assert.equal(p.dual.dead,hitSecond);
 }
}
let pairDraft=GRID.paintCell(GRID.blankDraft(0),12,2,'|');
pairDraft=GRID.paintCell(pairDraft,12,8,'B');
pairDraft=GRID.paintCell(pairDraft,20,5,'F');
pairDraft=GRID.paintCell(pairDraft,30,5,'C');
const pairLevel=customLevel(pairDraft);
assert.ok(validDraft(pairDraft));dataEqual(pairLevel.portals[1].dualModes,['robot','wave']);assert.equal(pairLevel.portals[2].reset,false);dataEqual(pairLevel.portals[2].dualModes,['robot','wave']);assert.equal(pairLevel.portals[3].mode,'cube');
assert.equal(GRID.paintCell(pairDraft,12,9,'|'),pairDraft);
const replacedPartner=GRID.paintCell(pairDraft,12,1,'|');assert.equal(GRID.codeAt(replacedPartner,12,2),'0');
dataEqual(customLevel(replacedPartner).portals[1].dualModes,['robot','ship']);
let speedPair=fresh(mixedLevel('cube','ship',[],[{x:2,mode:'dualCustom',speed:400,reset:false},{x:8,mode:'cube',speed:300,reset:true}]));
step(speedPair,false,STEP);const beforeSpeed=speedPair.dual.y;step(speedPair,false,STEP);assert.equal(speedPair.speed,400);assert.ok(speedPair.dual.y>beforeSpeed);assert.equal(speedPair.primaryMode,'cube');
while(speedPair.x<9&&!speedPair.dead)step(speedPair,false,STEP);assert.equal(speedPair.mode,'cube');assert.ok(!speedPair.dual&&!speedPair.primaryMode);
assert.throws(()=>fresh(mixedLevel('cube','invalid')),/Invalid dual pair/);
console.log('Custom Dual: 64 ordered combinations, independent physics, body collisions, mode exit, speed continuity and editor passed.');

{
let regionDraft=GRID.blankDraft(0);
for(const [x,y,code] of [[12,2,'@'],[13,2,'W'],[14,3,'2'],[12,3,'R']])regionDraft=GRID.paintCell(regionDraft,x,y,code);
const bounds=GRID.regionBounds(regionDraft,{col:14,row:3},{col:12,row:2});
dataEqual(bounds,{x:12,y:2,w:3,h:2});
const copied=GRID.readRegion(regionDraft,bounds);assert.equal(copied.cells.length,4);
const pasted=GRID.writeRegion(regionDraft,copied,20,4);assert.ok(pasted.ok);assert.equal(GRID.codeAt(pasted.draft,20,4),'@');assert.equal(GRID.codeAt(pasted.draft,12,2),'@');
assert.ok(!GRID.writeRegion(regionDraft,copied,12,2).ok);assert.ok(!GRID.writeRegion(regionDraft,copied,7,2).ok);assert.ok(!GRID.writeRegion(regionDraft,copied,90,9).ok);
const moved=GRID.writeRegion(regionDraft,copied,13,2,bounds);assert.ok(moved.ok);assert.equal(GRID.codeAt(moved.draft,12,2),'0');assert.equal(GRID.codeAt(moved.draft,13,2),'@');
const mirror=GRID.transformRegion(copied,'mirror');assert.equal(mirror.cells.find(q=>q.code==='#').x,2);assert.equal(mirror.cells.find(q=>q.code==='X').x,1);
const rotated=GRID.transformRegion(copied,'rotate');assert.equal(rotated.w,2);assert.equal(rotated.h,3);assert.ok(rotated.cells.some(q=>q.code==='#'));
const mirrored=GRID.writeRegion(regionDraft,mirror,12,2,bounds);assert.ok(mirrored.ok);assert.equal(GRID.codeAt(mirrored.draft,14,2),'#');
let one=GRID.paintCell(GRID.blankDraft(0),12,2,'@'),clip=GRID.readRegion(one,{x:12,y:2,w:1,h:1});for(let i=0;i<4;i++)clip=GRID.transformRegion(clip,'rotate');assert.equal(clip.cells[0].code,'@');
let portalDraft=GRID.paintCell(GRID.paintCell(GRID.blankDraft(0),12,1,'C'),20,2,'8'),pc=GRID.readRegion(portalDraft,{x:12,y:1,w:1,h:1});assert.ok(!GRID.writeRegion(portalDraft,pc,20,1).ok);assert.equal(GRID.transformRegion(pc,'rotate'),null);
let gapDraft=GRID.paintCell(GRID.blankDraft(0),12,0,'4'),gc=GRID.readRegion(gapDraft,{x:12,y:0,w:1,h:1});assert.ok(!GRID.writeRegion(gapDraft,gc,20,1).ok);assert.ok(GRID.writeRegion(gapDraft,gc,20,0).ok);
let partnerDraft=GRID.paintCell(GRID.blankDraft(0),12,2,'|'),part=GRID.readRegion(partnerDraft,{x:12,y:2,w:1,h:1});assert.ok(!GRID.writeRegion(partnerDraft,part,20,3).ok);
assert.equal(GRID.codeAt(GRID.eraseRegion(regionDraft,bounds),12,2),'0');assert.equal(GRID.codeAt(regionDraft,12,2),'@');
console.log('Region editor: selection, copy, paste, overlapping move, mirror, rotation, atomic conflicts and protected zones passed.');
}

{
 const lib=GRID.BUILTIN_STRUCTURES;
 assert.equal(lib.length,8);
 for(const a of lib){
  const clip=GRID.cleanStructureClip(a.clip);assert.ok(clip,a.name);
  const row=a.name==='Deckenkeile'?5:0;
  const q=GRID.writeRegion(GRID.blankDraft(0),clip,12,row);
  assert.ok(q.ok,a.name+': '+q.reason);
  assert.ok(validDraft(q.draft));assert.ok(customLevel(q.draft).objects.length+customLevel(q.draft).movingPlatforms.length>0);
 }
 const clip=lib[0].clip;let list=GRID.addStructure([],clip);
 assert.equal(list.length,1);assert.equal(list[0].id,1);assert.ok(list[0].clip!==clip);
 for(let i=1;i<24;i++)list=GRID.addStructure(list,clip);
 assert.equal(list.length,24);assert.equal(GRID.addStructure(list,clip),null);
 assert.equal(GRID.addStructure([], {w:1,h:1,cells:[]}),null);
 assert.equal(GRID.cleanStructureClip({w:1,h:1,cells:[{x:0,y:0,code:'$',sourceRow:0}]}),null);
 assert.equal(GRID.cleanStructureClip({w:1,h:1,cells:[{x:0,y:0,code:'2',sourceRow:0},{x:0,y:0,code:'3',sourceRow:0}]}),null);
 const data=new Map(),storage={getItem:k=>data.get(k),setItem:(k,v)=>data.set(k,v)};
 assert.ok(GRID.writeStructures('one',list,storage));
 dataEqual(GRID.readStructures('one',storage),list);dataEqual(GRID.readStructures('two',storage),[]);
 data.set('pulse-structures-v1:one','bad json');dataEqual(GRID.readStructures('one',storage),[]);
 assert.ok(!GRID.writeStructures('one',list,{setItem(){throw Error('quota')}}));
 const combined=GRID.writeRegion(GRID.blankDraft(0),lib[0].clip,12,0);
 assert.ok(combined.ok);assert.ok(GRID.writeRegion(combined.draft,lib[2].clip,26,0).ok);
 assert.ok(!GRID.writeRegion(combined.draft,lib[2].clip,12,0).ok);
 console.log('Structure library: eight prefabs, validation, composition, 24 custom slots, persistence, account isolation and quota fallback passed.');
}

{
 let p=GRID.blankDraft(0);
 for(const [x,y,code] of [[12,4,'y'],[13,3,'-'],[10,2,'+'],[11,2,'!'],[16,4,'R'],[17,3,'z']])p=GRID.paintCell(p,x,y,code);
 p=GRID.setCellParams(p,12,4,[2,1,-1,20,5,3,0]);
 p=GRID.setCellParams(p,13,3,[9,0,-2,18,0,0,0]);
 p=GRID.setCellParams(p,10,2,[2,0,0,0,0,0,0]);
 p=GRID.setCellParams(p,11,2,[3,0,0,15,0,1,270]);
 p=GRID.setCellParams(p,16,4,[3,0,0,0,0,0,0]);
 assert.ok(validDraft(p));assert.equal(GRID.parseParams(p).size,5);
 const l=customLevel(JSON.parse(JSON.stringify(p)));
 dataEqual(l.movingHazards.find(o=>o.x===384).motion,{dx:32,dy:-32,period:2,startTime:.5,once:true,ease:'linear',group:'motion-2'});
 assert.equal(l.movingPlatforms[0].motion.group,undefined);assert.equal(l.motionTriggers[0].group,'motion-2');
 assert.equal(l.visualTriggers[0].group,'visual-3');assert.equal(l.visualTriggers[0].value,270);
 assert.equal(l.objects.find(o=>o.type==='deco').visualGroup,'visual-3');
 const b=GRID.readRegion(p,{x:12,y:4,w:1,h:1}),q=GRID.writeRegion(p,b,20,4);
 assert.ok(q.ok);dataEqual(GRID.parseParams(q.draft).get(204),[2,1,-1,20,5,3,0]);
 const mirrored=GRID.transformRegion(b,'mirror');assert.equal(mirrored.cells[0].params[1],-1);
 const saved=GRID.addStructure([],b);dataEqual(saved[0].clip.cells[0].params,b.cells[0].params);
 assert.equal(GRID.parseParams(GRID.eraseRegion(p,{x:12,y:4,w:1,h:1})).has(124),false);
 assert.equal(GRID.parseParams(GRID.paintCell(p,12,4,'2')).has(124),false);
 assert.equal(GRID.parseParams(GRID.setCellParams(p,12,4,null)).has(124),false);
 assert.equal(GRID.setCellParams(p,13,3,[0,1,0,20,0,0,0]),p);
 assert.ok(!validDraft({...p,params:'124,2,100,0,20,0,0,0'}));
 assert.ok(!validDraft({...p,params:p.params+';'+p.params.split(';')[0]}));
 assert.ok(!validDraft({...GRID.blankDraft(0),params:'124,0,0,0,20,0,0,0'}));
 console.log('Per-object parameters: motion, groups, visual triggers, validation, serialization, copy, mirror, prefabs, erase and reset passed.');
}

{
 const {physicalPose,physicalHit}=ctx.PulseCampaign;
 const o={type:'hazard',x:100,y:100,w:32,h:32,physicalGroup:'visual-2'};
 const l={visualTriggers:[{group:'visual-2',time:0,property:'rotation',value:90,duration:1,ease:'linear'},{group:'visual-2',time:0,property:'scale',value:2,duration:1,ease:'linear'},{group:'visual-2',time:0,property:'opacity',value:0}]};
 const p=physicalPose(o,.5,l);assert.ok(Math.abs(p.w-48*Math.SQRT2)<1e-8);assert.ok(Math.abs(p.cx-116)<1e-8);assert.equal(ctx.PulseCampaign.visualState(o,1,l).opacity,1);
 assert.ok(physicalHit(o,.5,1/240,l,140,146,110,120,0,0,false));
 assert.ok(!physicalHit(o,.5,1/240,l,180,185,110,120,0,0,false));
 const bar={...o,w:100,h:4,physicalGroup:1};
 const turn={visualTriggers:[{group:1,time:0,property:'rotation',value:360,duration:1/240,ease:'linear'}]};
 assert.ok(physicalHit(bar,1/240,1/240,turn,148,152,138,142,0,0,false),'full turn crosses player although endpoints miss');
 assert.ok(!physicalHit(bar,1/240,1/240,turn,148,152,138,142,0,0,true),'teleport checks only final pose');
 const jump={visualTriggers:[{group:1,time:.002,property:'rotation',value:180,duration:0}]};
 assert.ok(!physicalHit(bar,1/240,1/240,jump,148,152,138,142,0,0,false),'instant transform does not sweep intermediate rotation');
 const saw={...o,type:'saw'};assert.equal(physicalPose(saw,1,l).collisionRadius,28);
 let draft=GRID.blankDraft(0);for(const [x,y,code] of [[12,4,'H'],[13,5,'1'],[14,4,'z'],[10,2,'!'],[11,2,'?']])draft=GRID.paintCell(draft,x,y,code);
 for(const [x,y,a] of [[12,4,[2,0,0,0,0,0,0]],[13,5,[2,0,0,0,0,0,0]],[14,4,[9,2,0,18,0,0,3]],[10,2,[2,0,0,10,0,1,180]],[11,2,[2,0,0,10,0,1,200]]])draft=GRID.setCellParams(draft,x,y,a);
 assert.ok(validDraft(draft));const level=customLevel(draft);assert.equal(level.physicalHazards.length,3);assert.equal(level.movingHazards.length,0);assert.ok(level.physicalHazards.every(o=>o.physicalGroup==='visual-2'));
 const moving=level.physicalHazards.find(o=>o.motion);assert.equal(moving.motion.dx,64);assert.ok(physicalPose(moving,5,level).scale===2);
 const fixture={rev:2,speed:300,portals:[{x:0,mode:'cube',speed:300,reset:true}],objects:[],physicalHazards:[{type:'hazard',x:30,y:290,w:32,h:32,physicalGroup:1}],visualTriggers:[{group:1,time:0,property:'scale',value:3,duration:0}],gaps:[],end:2000};
 const q=fresh(fixture);for(let i=0;i<30&&!q.dead;i++)step(q,false,STEP);assert.ok(q.dead,'grown hazard kills through transformed surface');
 console.log('Physical transforms: geometry, continuous full-turn sweep, instantaneous transition, teleport, saw radius, editor groups, movement combination and runtime passed.');
}

// Evaluate the actual Firebase expression with JS equivalents of its string methods.
{
 const rules=JSON.parse(fs.readFileSync(path.join(__dirname,'firebase/database.rules.json'),'utf8')).rules;
 const expr=rules.pulseLevelsV1.$id.params['.validate'];
 const evaluate=new Function('newData','return Boolean('+expr.replaceAll('.replace(','.replaceAll(').replaceAll('.matches(','.match(')+')');
 const accepts=(s,v=2)=>evaluate({val:()=>s,isString:()=>typeof s==='string',parent:()=>({child:()=>({val:()=>v})})});
 const legacy=/^[0-9]{1,4}(,-?[0-9]{1,4}){7}(;[0-9]{1,4}(,-?[0-9]{1,4}){7}){0,159}$/;
 const records=n=>Array.from({length:n},(_,i)=>i+',0,-1,9999,-9999,2,3,4').join(';');
 const check=s=>assert.equal(accepts(s),s.length<=8000&&legacy.test(s)&&!s.includes('\n'),JSON.stringify(s).slice(0,100));
 for(let n=0;n<=200;n++)check(records(n));
 for(const s of [records(1),records(2),records(3),'0000,-0000,0000,0,9,90,-99,999']){
  check(s);
  for(let i=0;i<=s.length;i++){
   check(s.slice(0,i)+s.slice(i+1));
   for(const c of ['0','9',',',';','-','+','a',' ','\n'])check(s.slice(0,i)+c+s.slice(i));
  }
 }
 assert.ok(accepts(records(160)));assert.ok(!accepts(records(161)));
 assert.ok(!accepts(records(1),1));assert.ok(!accepts(123));
 console.log('Firebase parameter validation: format, count, malformed mutations and type checks passed');
}
