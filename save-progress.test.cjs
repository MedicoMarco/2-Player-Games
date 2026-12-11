'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const {test}=require('node:test');
const online=fs.readFileSync('app/online.js','utf8');
const source=online.slice(online.indexOf('const PROG_KEYS='),online.indexOf('function olLoad()'));
const clone=v=>v==null?v:JSON.parse(JSON.stringify(v));
const settle=async()=>{for(let i=0;i<5;i++)await new Promise(r=>setImmediate(r))};
function sharedCloud(initial){
 const shared={value:clone(initial),writes:[],listeners:new Set(),fail:false,hold:null};
 shared.emit=()=>{for(const listener of shared.listeners)listener({val:()=>clone(shared.value)})};
 shared.ref=path=>({
  on:(_event,fn)=>{shared.listeners.add(fn);fn({val:()=>clone(shared.value)})},
  off:(_event,fn)=>shared.listeners.delete(fn),
  transaction:async fn=>{
   if(shared.fail)throw Error('Offline');
   if(shared.hold)await shared.hold;
   const next=fn(clone(shared.value));
   if(next===undefined)return {committed:false,snapshot:{val:()=>clone(shared.value)}};
   shared.value=clone(next);shared.writes.push({path,value:clone(next)});shared.emit();
   return {committed:true,snapshot:{val:()=>clone(next)}};
  }
 });
 return shared;
}
function client(cloud,initial,uid='test'){
 const S=clone(initial),OL={me:uid,pready:true,db:{ref:cloud.ref}},notices=[];
 const ctx={S,OL,cur:null,toast:x=>notices.push(x),localStorage:{setItem(){}},applyTheme(){},skin(){},menu(){},catalogIds:ids=>[...new Set(ids)],setTimeout,clearTimeout,addEventListener(){}};
 const api=vm.runInNewContext(source+'\n;({progDelta,progCompose,progEqual,progPush,progWatch,progStop,progMerge,progOut,setState:s=>progState=s})',ctx);
 const state={uid,ack:clone(cloud.value),base:clone(cloud.value),ref:cloud.ref('users/'+uid+'/progress'),busy:false,again:false,incoming:null};
 api.setState(state);api.progWatch(state);
 return {api,state,S,OL,notices,ctx};
}
const initial={rs:0,ts:1,high:{pong:5,tennis:4},ach:{first:1},sk:[0,1],fav:['pong'],rc:200};
const local=()=>({...clone(initial),prs:0});
test('transaction merges records and preserves unrelated changes while idle writes stay suppressed',async()=>{
 const cloud=sharedCloud(initial),a=client(cloud,local()),b=client(cloud,local());
 try{
  a.api.progPush(1);await settle();assert.equal(cloud.writes.length,0);
  a.S.high.pong=12;a.S.rc=150;a.S.ach.a=1;a.api.progPush(1);await settle();
  b.S.high.pong=7;b.S.high.tennis=8;b.S.rc=180;b.S.ach.b=1;b.api.progPush(1);await settle();
  assert.equal(cloud.value.high.pong,12);assert.equal(cloud.value.high.tennis,8);
  assert.equal(cloud.value.rc,150);assert.equal(cloud.value.ach.a,1);assert.equal(cloud.value.ach.b,1);
  a.api.progPush(1);await settle();assert.equal(a.S.high.tennis,8);assert.equal(b.S.high.pong,12);
  assert.equal(cloud.listeners.size,2);
 }finally{a.api.progStop();b.api.progStop();assert.equal(cloud.listeners.size,0)}
});
test('failed write retains baseline, in-flight change is queued, and account switch stops writes',async()=>{
 const cloud=sharedCloud(initial),a=client(cloud,local());
 try{
  cloud.fail=true;a.S.high.tennis=8;a.api.progPush(1);await settle();
  assert.equal(a.state.ack.high.tennis,4);assert.equal(cloud.value.high.tennis,4);
  cloud.fail=false;a.api.progPush(1);await settle();assert.equal(a.state.ack.high.tennis,8);
  let release;cloud.hold=new Promise(r=>release=r);
  a.S.high.pong=9;a.api.progPush(1);await settle();
  a.S.high.pong=10;a.api.progPush(1);cloud.hold=null;release();await settle();
  assert.equal(cloud.value.high.pong,10);
  const count=cloud.writes.length;a.OL.me='other';a.S.high.pong=11;a.api.progPush(1);await settle();
  assert.equal(cloud.writes.length,count);
 }finally{a.api.progStop()}
});
test('new reset generation wins, including against another device playing with stale progress',async()=>{
 const cloud=sharedCloud(initial),a=client(cloud,local()),b=client(cloud,local());
 try{
  b.ctx.cur={};a.S.prs=123;a.S.high={};a.S.ach={};delete a.S.rc;
  a.api.progPush(1);await settle();assert.equal(cloud.value.rs,123);
  b.S.high.pong=999;b.api.progPush(1);await settle();assert.equal(cloud.value.high?.pong,undefined);
  assert.equal(b.S.high.pong,999,'active game state is not replaced mid-game');
  b.ctx.cur=null;b.api.progPush(1);await settle();assert.equal(b.S.prs,123);assert.equal(b.S.high.pong,undefined);
  b.S.high.pong=2;b.api.progPush(1);await settle();assert.equal(cloud.value.high.pong,2);
  assert.equal(a.api.progCompose({rs:123,high:{pong:3}},{rs:0,high:{pong:100}},{}).high.pong,3);
 }finally{a.api.progStop();b.api.progStop()}
});
test('favorite removal, unrelated preference edits and conservative count merging',async()=>{
 const cloud=sharedCloud({...initial,pl:12,d:1,snd:1}),a=client(cloud,{...local(),pl:12,d:1,snd:1}),b=client(cloud,{...local(),pl:12,d:1,snd:1});
 try{
  a.S.fav=[];a.S.d=2;a.S.pl=15;a.api.progPush(1);await settle();
  // Firebase omits empty arrays in snapshots.
  delete cloud.value.fav;cloud.emit();
  b.S.snd=0;b.S.pl=14;b.api.progPush(1);await settle();
  assert.equal(cloud.value.d,2);assert.equal(cloud.value.snd,0);assert.equal(cloud.value.pl,15);
  assert.equal((cloud.value.fav||[]).length,0);assert.equal(b.S.fav.length,0);
  assert.deepEqual(clone(a.api.progDelta({ts:1,rs:0,sk:[0,1]},{ts:2,rs:0,sk:{0:0,1:1}})),{});
 }finally{a.api.progStop();b.api.progStop()}
});

test('switching account does not carry the previous account reset generation or records',()=>{
 const cloud=sharedCloud({rs:1,ts:10,high:{pong:4}}),a=client(cloud,{prs:999,puid:'previous',high:{pong:100},ach:{old:1}},'test');
 try{
  a.api.progMerge(cloud.value);
  assert.equal(a.S.prs,1);assert.equal(a.S.high.pong,4);assert.equal(a.S.ach.old,undefined);assert.equal(a.S.puid,'test');
 }finally{a.api.progStop()}
});
test('local reset generation is retained on login until it is synchronized',()=>{
 const cloud=sharedCloud(initial),a=client(cloud,{prs:123,puid:'test',high:{},ach:{}});
 try{a.api.progMerge(initial);assert.equal(a.S.prs,123);assert.equal(a.S.high.pong,undefined)}
 finally{a.api.progStop()}
});
