'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const ctx=vm.createContext({});ctx.window=ctx;
for(const n of ['campaign','game'])vm.runInContext(fs.readFileSync(path.join(__dirname,'../pulse-circuit',n+'.js'),'utf8'),ctx);
const C=ctx.PulseCampaign,dt=1/240;
function body(mode,size,ground=false){const l={miniPhysicsVersion:2,rev:2,speed:300,portals:[{x:0,mode,speed:300,reset:true,size}],objects:[],gaps:[],end:5000};const p=C.fresh(l);if(!ground){p.y=180;p.on=false;p.support=null;p.vy=0;}return p;}
function ticks(p,held,n){for(let i=0;i<n;i++)C.step(p,held,dt);assert.ok(!p.dead);return p;}
for(const mode of C.individualModes)assert.equal(body(mode,20).size,20,mode+' size portal');
for(const held of [false,true]){const n=body('wave',32),m=body('wave',20);ticks(n,held,16);ticks(m,held,16);assert.equal(Math.abs(m.vy),600);assert.ok(Math.abs(m.y-180)>Math.abs(n.y-180));assert.ok(Math.abs(Math.abs(m.rot)-Math.atan(2))<1e-8);}
for(const mode of ['ship','swing','ball'])for(const held of [false,true]){const n=body(mode,32),m=body(mode,20);ticks(n,held,12);ticks(m,held,12);assert.ok(Math.abs(m.y-180)>Math.abs(n.y-180),mode+' faster vertical motion');}
{const n=body('ufo',32),m=body('ufo',20);ticks(n,false,12);ticks(m,false,12);assert.ok(m.y>n.y);}
for(const mode of ['cube','robot']){const n=body(mode,32,true),m=body(mode,20,true),ny=n.y,my=m.y;ticks(n,true,18);ticks(m,true,18);assert.ok(my-m.y<ny-n.y,mode+' smaller jump');}
for(const size of [20,32]){const p=body('spider',size,true);ticks(p,true,1);assert.equal(p.y,54);assert.equal(p.gravity,-1);}
for(const mode of C.individualModes){const p=body(mode,20);const l=p.level;l.portals.push({x:1,mode,speed:300,reset:false,size:32});ticks(p,false,1);assert.equal(p.size,32);}
console.log('Mini physics: all eight forms, wave slope, bidirectional acceleration, shorter jumps, instant spider and normal-size restoration passed.');