'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
const html=require('./scripts/app-source.cjs')();
const source=html.slice(html.indexOf('const olSport=id=>'),html.indexOf('function rKey(k,d)'));
const build=new Function('K','W','H','cl','rKey','pDown','pMove','pUp','cur', 'let idle=0,over=0;'+source+'return {olSportKey,olSportKeyEdge,olSportRelease,olSportsHostInput,setPhase:(a,b)=>{idle=a;over=b}}');
const K={},events=[],calls=[];
const api=build(K,800,480,(v,a,b)=>Math.max(a,Math.min(v,b)),(k,d)=>{events.push([k,d]);if(d)K[k]=1;else delete K[k]},(...a)=>calls.push(['d',...a]),(...a)=>calls.push(['m',...a]),(...a)=>calls.push(['u',...a]),{});
for(const gid of ['bball','kicker']){
 const h={},g={},ss={gid},host=[],guest=[];
 const edge=(a,p,c,d)=>api.olSportKeyEdge(a,gid,c,p,d,(k,d)=>{(p?guest:host).push([k,d]);if(p)api.olSportsHostInput(ss,{k,d})});
 edge(h,0,'ArrowUp',true);edge(h,0,'KeyW',true);edge(h,0,'ArrowUp',false);assert.deepEqual(host,[['KeyW',1]]);
 edge(g,1,'KeyW',true);edge(g,1,'ArrowUp',true);edge(g,1,'KeyW',false);assert.equal(K.ArrowUp,1);edge(g,1,'ArrowUp',false);assert.equal(K.ArrowUp,undefined);
 edge(h,0,'KeyW',false);assert.deepEqual(host,[['KeyW',1],['KeyW',0]]);
 edge(g,1,'Space',true);edge(g,1,'Enter',true);edge(g,1,'Space',false);assert.equal(K.Enter,1);edge(g,1,'Enter',false);assert.equal(K.Enter,undefined);
 if(gid==='bball'){edge(h,0,'ShiftRight',true);edge(g,1,'ShiftLeft',true);edge(g,1,'ShiftRight',true);edge(g,1,'ShiftLeft',false);assert.equal(K.BasketGuestSprint,1);edge(g,1,'ShiftRight',false);assert.equal(K.BasketGuestSprint,undefined);assert.deepEqual(host.at(-1),['ShiftLeft',1]);}
 else assert.equal(api.olSportKey(gid,'ArrowLeft',1),null);
 assert.ok(api.olSportsHostInput(ss,{k:'KeyW',d:1}));assert.equal(K.KeyW,undefined);
 api.olSportsHostInput(ss,{k:'ArrowDown',d:1});api.olSportsHostInput(ss,{k:'ArrowDown',d:1});assert.equal(events.filter(x=>x[0]==='ArrowDown'&&x[1]===1).length,gid==='bball'?1:2);
 api.olSportsHostInput(ss,{k:'ArrowDown',d:0});
 api.setPhase(1,0);api.olSportsHostInput(ss,{k:'Enter',d:1});assert.equal(K.Enter,undefined);api.setPhase(0,0);
 calls.length=0;api.olSportsHostInput(ss,{p:'m',i:1,x:500,y:430});assert.equal(calls.length,0);
 api.olSportsHostInput(ss,{p:'d',i:1,x:466,y:431});api.olSportsHostInput(ss,{p:'d',i:2,x:648,y:431});api.olSportsHostInput(ss,{p:'m',i:1,x:505,y:440});
 api.olSportsHostInput(ss,{p:'c',i:2});api.olSportsHostInput(ss,{p:'u',i:1,x:505,y:440});api.olSportsHostInput(ss,{p:'m',i:1,x:600,y:440});
 assert.deepEqual(calls.map(x=>x.slice(0,3)),[['d',1,'g1'],['d',1,'g2'],['m',1,'g1'],['u',1,'g2'],['m',1,'g1'],['u',1,'g1']]);assert.equal(calls[3][3],true);assert.equal(calls[4][6],true);assert.equal(ss.sportPointers.size,0);
 api.olSportRelease(h,(k,d)=>host.push([k,d]));assert.deepEqual(h,{});
}
assert.ok(html.includes('data-online-game=')&&html.includes("bd('igonline',()=>olOpenGame(g.id))")&&html.includes('olInvite(u,OL.quickGame,OL.t||S.t)'));
assert.ok(html.includes('clearInput();ss.sportHostKeys={};ss.sportPointers=new Set()'));assert.ok(html.includes('ss.sportReady=m.o===null'));
const rules=JSON.parse(fs.readFileSync('firebase/database.rules.json','utf8')).rules;
for(const field of [rules.matches.$mid.game,rules.presence.$uid.tabs.$tab.g]){const re=new RegExp(field['.validate'].match(/matches\(\/(.+)\/\)/)[1]);assert.ok(re.test('bball')&&re.test('kicker'))}
console.log('Online sports: both roles, keyboard aliases, sprint, duplicate edges, two touch IDs, cancellation, round gating, direct lobby and Firebase allowlists passed.');
