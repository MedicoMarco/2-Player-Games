'use strict';
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),assert=require('node:assert/strict');
const authored=require('./pulse-authored-level.cjs'),installer=require('./install-pulse-campaign.cjs'),cfg=require('./pulse-blueprints/sunset-drive-r1.json');
const root=path.join(__dirname,'..'),ctx=vm.createContext({});ctx.window=ctx;
for(const n of ['architecture','level-layouts','verified-layouts','authored-campaign','campaign'])vm.runInContext(fs.readFileSync(path.join(root,'pulse-circuit',n+'.js'),'utf8'),ctx);
const compiled=authored.compile(ctx,cfg),l=compiled.level;
assert.equal(l.gaps.length,0);assert.equal(l.sections.length,6);
assert.deepEqual(Array.from(l.sections,s=>s.mode),['cube','ship','cube','ship','cube','ship']);
assert.equal(new Set(l.sections.map(s=>s.artTheme)).size,6);
assert.ok(l.sections.every(s=>s.speed===l.speed));
assert.ok(authored.platformLayoutAudit(l).passed);
assert.ok(l.objects.every(o=>!['orb','pad','saw'].includes(o.type)));
for(const s of l.sections.filter(s=>s.mode==='ship')){
 const hazards=l.objects.filter(o=>o.type==='hazard'&&o.x>=s.start&&o.x<s.end);
 const edges=[s.start,...hazards.flatMap(o=>[o.x,o.x+o.w]),s.end].sort((a,b)=>a-b);
 for(let i=1;i<edges.length;i++){
  const x=(edges[i-1]+edges[i])/2,active=hazards.filter(o=>o.x<=x&&x<o.x+o.w);
  const ceiling=Math.max(54,...active.filter(o=>o.side==='top').map(o=>o.y+o.h));
  const floor=Math.min(372,...active.filter(o=>o.side==='bottom').map(o=>o.y));
  assert.ok(floor-ceiling>=190,'ship corridor too narrow at '+x);
 }
 assert.ok(hazards.every(o=>o.x-s.start>=150&&s.end-o.x-o.w>=100),'portal recovery clearance');
}
const a=authored.certify(ctx,cfg,compiled);
assert.equal(a.quality.referenceReplayPasses,5);assert.equal(a.quality.checkpointReplayPasses,5);
assert.ok(a.quality.nearTimingPassRatio>=.85);
assert.ok(a.quality.constantInputBypasses.every(x=>!x));
const reg=installer.parse(fs.readFileSync(path.join(root,'pulse-circuit','authored-campaign.js'),'utf8'));
assert.equal(reg.active[0],15);assert.equal(reg.active[1],2);assert.equal(reg.active[2],2);
const entry=reg.entries.find(e=>e.slot===3&&e.revision===1);
assert.ok(entry);assert.deepEqual(entry.config,cfg);assert.deepEqual(entry.artifact,a);
assert.equal(entry.reviewed,false);assert.equal(entry.ownerApproved,true);assert.equal(reg.active[3],1);
const staged=reg;
if(process.env.PULSE_PREVIEW_OUT){fs.mkdirSync(process.env.PULSE_PREVIEW_OUT,{recursive:true});fs.writeFileSync(path.join(process.env.PULSE_PREVIEW_OUT,'authored-campaign.js'),installer.serialize(staged));fs.writeFileSync(path.join(process.env.PULSE_PREVIEW_OUT,'sunset-drive-certified.json'),JSON.stringify(staged.entries.at(-1).config,null,2));}
console.log('Sunset Drive candidate:',JSON.stringify({quality:a.quality,revision:entry.revision}));
