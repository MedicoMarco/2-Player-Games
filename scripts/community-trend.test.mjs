import test from 'node:test';
import assert from 'node:assert/strict';
import {scoreTrend,refreshTrendSnapshot} from '../functions/api/trend.js';
const day=20803,now=day*86400000+20000;
const rows=(data)=>({recentPlaytime:data});
test('recent time wins over older equal time, accounts contribute globally',()=>{
 const ranked=scoreTrend({a:rows({[day-5]:{pong:3600},[day]:{tennis:3600}}),b:rows({[day]:{tennis:120}})},now);
 assert.equal(ranked[0].game,'tennis');assert.equal(ranked[0].players,2);
});
test('only actual valid recent seconds count, deterministic ties',()=>{
 assert.deepEqual(scoreTrend({a:rows({[day-7]:{pong:3600},[day+1]:{pong:3600},[day]:{fake:3600,tennis:0,pong:60,chess:60,hockey:86401}})},now).map(x=>x.game),['chess','pong']);
 assert.deepEqual(scoreTrend({},now),[]);
});
test('shared snapshot reused, no data preserves previous global trend',async()=>{
 let value=null,users={a:rows({[day]:{pong:120}})},reads=0;
 const db=async(path,method='GET',next)=>{if(path==='users'){reads++;return {value:users}}if(method==='PUT'){value=next;return {ok:true}}return {value,etag:'etag'}};
 const first=await refreshTrendSnapshot(db,now);assert.equal(first.game,'pong');
 assert.deepEqual(await refreshTrendSnapshot(db,now+1000),first);assert.equal(reads,1);
 users={};const later=await refreshTrendSnapshot(db,now+60001);assert.equal(later.game,'pong');assert.equal(later.measured,false);
});
test('concurrent snapshot publication returns the shared winner',async()=>{
 const shared={game:'chess',updatedAt:now,measured:true};
 let reads=0;
 const db=async(path,method='GET')=>path==='users'?{value:{a:rows({[day]:{pong:120}})}}:method==='PUT'?{ok:false}:{value:++reads===1?null:shared,etag:'old'};
 assert.deepEqual(await refreshTrendSnapshot(db,now),shared);
});
