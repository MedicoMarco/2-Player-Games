'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
const html=fs.readFileSync('index.html','utf8');
const start=html.indexOf('const tdefense=()=>{'),end=html.indexOf('\nICON.tdefense=',start);
assert.ok(start>=0&&end>start);
const source=html.slice(start,end).replace('return api;','return {api,LEVELS,UN,TW,buildMap,tdTerrain,tdDecor,genWave,drawSelect,select:i=>{selectPage=i;ui=[]},page:()=>selectPage,buttons:()=>ui,mode:v=>{selectEndless=v},boss:(i)=>{startLevel(i);spawn({ty:"boss",p:0,w:CL.waves});const e=E[0];e.hp=e.mx*.60;step(.001);return {phase:e.phase,shield:e.shield,speed:e.sp,hp:e.hp,mx:e.mx,adds:E.slice(1).map(q=>q.ty)} }};');
const gradient={addColorStop(){}},noop=()=>{};
const canvas=new Proxy({createRadialGradient:()=>gradient,createLinearGradient:()=>gradient,measureText:t=>({width:String(t).length*7})},{get:(t,k)=>k in t?t[k]:noop,set:(t,k,v)=>(t[k]=v,true)});
const S={d:1,high:{'td-prog':8,'td-s-0-1':3},anim:false},V={por:false};
const rt=new Function('window','document','c','LV','S','V','ON','snd','setTimeout','rnd','spark','ach','save','gdef','highScore','LS','L',source+'\nreturn tdefense();')({}, {createElement:()=>({getContext:()=>canvas})},canvas,a=>a[1],S,V,false,noop,noop,(a,b)=>(a+b)/2,noop,noop,noop,{id:'tdefense'},()=>0,[],{x:NaN,y:NaN});
const names=['Aschepfad','Lavafluss','Knochenkathedrale','Seelenmoor','Thron des Fürsten','Frostgruft','Sternenbruch','Ewige Zitadelle','Jadegarten','Dünenarchiv','Mondhafen','Uhrwerkbastion'];
assert.deepEqual(rt.LEVELS.map(l=>l.n),names);
let count=0;
for(let i=8;i<12;i++){
 const l=rt.LEVELS[i];rt.api.dbg.start(i,false);
 const m=l._m;assert.equal(m.grid.length,260);assert.equal(m.P.length,l.paths.length);assert.ok(l.runes.length>=7);
 assert.ok(m.grid.filter(k=>k===0).length>=150);
 for(const p of l.paths){assert.ok(p[0][0]===-1||p[0][1]===-1||p[0][1]===13);assert.deepEqual(p.at(-1),l.paths[0].at(-1));for(let j=1;j<p.length;j++)assert.ok(p[j][0]===p[j-1][0]||p[j][1]===p[j-1][1]);}
 const free=rt.api.dbg.free();for(const [x,y] of l.runes){assert.equal(m.grid[y*20+x],0);assert.ok(free.some(q=>q[0]===x&&q[1]===y))}
 for(const [x,y] of l.decor)assert.equal(m.grid[y*20+x],2);
 assert.equal(rt.tdTerrain(l),rt.tdTerrain(l));for(const [x,y,k] of l.decor)if(!['water','lotus'].includes(k))rt.tdDecor(x*40+20,y*40+20,k);
 for(let w=1;w<=l.waves;w++){const plan=rt.api.dbg.wavePlan(w);assert.deepEqual(plan,rt.api.dbg.wavePlan(w));assert.ok(plan.length>0&&plan.every(e=>Number.isFinite(e.t)&&e.p>=0&&e.p<l.paths.length&&rt.UN[e.ty]));assert.equal(plan.filter(e=>e.ty==='boss').length,w===l.waves?1:0);assert.ok(plan.every((e,j)=>!j||e.t>=plan[j-1].t));count++}
 const phase=rt.boss(i);assert.equal(phase.phase,1);if(l.bossKit.shield)assert.ok(phase.shield>0);if(l.bossKit.speed)assert.ok(phase.speed>rt.UN.boss.sp);if(l.bossKit.heal)assert.ok(phase.hp>phase.mx*.60);if(l.bossKit.adds)assert.deepEqual(phase.adds,[l.bossKit.adds,l.bossKit.adds]);
 rt.api.dbg.start(i,true);for(const w of [10,20,50,100]){const plan=rt.api.dbg.wavePlan(w);assert.equal(plan.filter(e=>e.ty==='boss').length,1);assert.ok(plan.every(e=>e.p<l.paths.length));}
 rt.api.dbg.start(i,false);rt.api.dbg.end(true);assert.equal(S.high['td-prog'],i+1);assert.equal(S.high['td-s-'+i+'-1'],3);
}
assert.equal(S.high['td-s-0-1'],3);
for(const por of [false,true]){V.por=por;rt.select(2);rt.mode(true);rt.drawSelect({por,PW:por?480:800,PH:por?800:480});assert.equal(rt.page(),2);assert.ok(rt.buttons().length>=4);}
const ranks=fs.readFileSync('friend-ranks.js','utf8'),rules=fs.readFileSync('firebase/database.rules.json','utf8');
assert.ok(ranks.includes("td-(endless|s)-([0-9]|1[01])-[0-3]"));assert.ok(rules.includes("td-(endless|s)-([0-9]|1[01])-[0-3]"));
console.log('Höllenwacht: '+count+' campaign wave plans, 16 endless boss plans, 4 boss phase checks, map render calls, progression and score keys passed.');
