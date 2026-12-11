'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
const html=require('./scripts/app-source.cjs')(),rules=JSON.parse(fs.readFileSync('firebase/database.rules.json','utf8')).rules;
const source=html.slice(html.indexOf('const olSport=id=>'),html.indexOf('const olSportId='));
const api=new Function(source+'return {olDuelGame,olRoomGame,olOnlineGame,ONLINE_DUEL_GAMES,ONLINE_ROOM_GAMES}')();
const re=new RegExp(rules.matches.$mid.game['.validate'].match(/matches\(\/(.+)\/\)/)[1]);
const rooms=[...rules.rooms.$code.game['.validate'].matchAll(/newData\.val\(\) === '([^']+)'/g)].map(x=>x[1]);
const ids=[...html.matchAll(/\bid:'([a-z]+)'/g)].map(x=>x[1]);
assert.equal(api.ONLINE_DUEL_GAMES.length,29);assert.equal(api.ONLINE_ROOM_GAMES.length,6);
for(const id of api.ONLINE_DUEL_GAMES){assert.ok(re.test(id)&&ids.includes(id)&&api.olOnlineGame(id)&&!api.olRoomGame(id),id)}
assert.deepEqual([...api.ONLINE_ROOM_GAMES].sort(),rooms.sort());
for(const id of rooms){assert.ok(api.olOnlineGame(id)&&!api.olDuelGame(id),id);assert.equal(ids.includes(id),id!=='driftrace',id)}
for(const id of ['sudoku','fabrik','tdefense','solitaire','pulsecircuit','superbowling','kristall','trafficcontrol','precisionparking','cup','unknown'])assert.equal(api.olOnlineGame(id),false,id);
const calls=[],OL={},S={t:7},GAMES=[...api.ONLINE_DUEL_GAMES,...api.ONLINE_ROOM_GAMES.filter(id=>id!=='driftrace')].map(id=>({id}));
const create={closest:()=>({classList:{add:x=>calls.push(x)},scrollIntoView:()=>calls.push('scroll')}),focus:()=>calls.push('focus')};
const openSource=html.slice(html.indexOf('function olOpenGame(id)'),html.indexOf('function olClose()',html.indexOf('function olOpenGame(id)')));
const run=new Function('OL','S','GAMES','olOnlineGame','olRoomGame','olClose','start','olOpen','toMenu','toast','$','let cur=null,cup=null;'+openSource+'return olOpenGame')(OL,S,GAMES,api.olOnlineGame,api.olRoomGame,()=>calls.push('close'),id=>calls.push('start:'+id),()=>calls.push('open'),()=>calls.push('menu'),x=>calls.push('toast'),()=>({querySelector:()=>create}));
for(const id of api.ONLINE_DUEL_GAMES.filter(id=>id!=='garagerepublic')){calls.length=0;run(id);assert.equal(OL.quickGame,id);assert.equal(OL.t,7);assert.equal(OL.tab,'fr');assert.deepEqual(calls,['open'])}
calls.length=0;run('garagerepublic');assert.deepEqual(calls,['start:garagerepublic']);
for(const id of api.ONLINE_ROOM_GAMES.filter(id=>id!=='driftrace')){calls.length=0;run(id);assert.deepEqual(calls,['close','start:'+id,'online-entry-highlight','focus','scroll'])}
calls.length=0;run('driftrace');assert.deepEqual(calls,[]);
calls.length=0;run('fabrik');assert.equal(calls.length,0);OL.sess={};run('pong');assert.deepEqual(calls,['toast']);delete OL.sess;
assert.ok(html.includes('olOnlineGame(g.id)?')&&html.includes('olDuelGame(g.id)?')&&html.includes('olDuelGame(OL.quickGame)')&&html.includes('cupAll().filter(olDuelGame)'));
const joinSource=html.slice(html.indexOf('async function olJoinRoom('),html.indexOf('/* ---- Klick-Verteilung ---- */'));
function joinContext(current,game){
  return new Function('olRoomGame','cur','gdef','calls',`let cup={},ON=null,OL={};
    const toast=()=>calls.push('blocked');
    const start=(id,_skip,options)=>{calls.push([id,options?.mode]);cur={joinCode:code=>code}};
    ${joinSource}
    return olJoinRoom;
  `)(api.olRoomGame,current,game,calls);
}
(async()=>{
  calls.length=0;
  const code='A'.repeat(20);
  assert.equal(await joinContext(null,null)(code,'driftrace'),code);
  assert.deepEqual(calls,[['driftduell','race']]);
  calls.length=0;
  const currentRace={canJoin:()=>true,joinCode:code=>code};
  assert.equal(await joinContext(currentRace,{id:'driftduell'})(code,'driftrace'),code);
  assert.deepEqual(calls,[]);
  console.log('Online entry: duel and room routing, Drift Duell race invitations, and Firebase allowlists passed.');
})().catch(error=>{console.error(error);process.exitCode=1;});
